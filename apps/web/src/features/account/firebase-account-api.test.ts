import type { User } from "firebase/auth";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createFirebaseAccountApi } from "./firebase-account-api";

const authState = vi.hoisted(() => ({
  currentUser: null as { uid: string } | null,
}));

vi.mock("@/features/auth/firebase", () => ({
  auth: authState,
}));

function user(getIdToken: () => Promise<string>): User {
  return { uid: "first-user", getIdToken } as User;
}

const account = {
  user: { id: 1 },
  patreon: { connected: true },
  membership: { status: "active", verifiedAt: "2027-01-01T10:00:00Z" },
};

beforeEach(() => {
  authState.currentUser = { uid: "first-user" };
  vi.stubEnv("VITE_API_BASE_URL", "https://api.glodvaka.com/v1");
});

afterEach(() => {
  authState.currentUser = null;
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Firebase account API isolation", () => {
  it("uses the current Firebase user's token for whoami", async () => {
    const request = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json(account));
    vi.stubGlobal("fetch", request);
    const getIdToken = vi.fn(async () => "first-token");

    await expect(
      createFirebaseAccountApi(user(getIdToken)).retrieve(),
    ).resolves.toEqual(account);
    expect(getIdToken).toHaveBeenCalledOnce();
    expect(request).toHaveBeenCalledWith(
      "https://api.glodvaka.com/v1/whoami",
      expect.objectContaining({
        headers: {
          Authorization: "Bearer first-token",
          Accept: "application/json",
        },
      }),
    );
  });

  it("does not send a request after the account changes during token acquisition", async () => {
    const request = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", request);
    const api = createFirebaseAccountApi(
      user(async () => {
        authState.currentUser = { uid: "other-user" };
        return "first-token";
      }),
    );

    await expect(api.retrieve()).rejects.toThrow(
      "Authenticated account has changed",
    );
    expect(request).not.toHaveBeenCalled();
  });

  it("rejects a response if the account changed while it was pending", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        authState.currentUser = null;
        return Response.json(account);
      }),
    );

    await expect(
      createFirebaseAccountApi(user(async () => "token")).retrieve(),
    ).rejects.toThrow("Authenticated account has changed");
  });
});
