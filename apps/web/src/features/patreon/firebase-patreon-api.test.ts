import type { User } from "firebase/auth";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createFirebasePatreonApi } from "./firebase-patreon-api";

const authState = vi.hoisted(() => ({
  currentUser: null as { uid: string } | null,
}));

vi.mock("@/features/auth/firebase", () => ({
  auth: authState,
}));

function createUser(getIdToken: () => Promise<string>): User {
  return { uid: "first-user", getIdToken } as User;
}

beforeEach(() => {
  authState.currentUser = { uid: "first-user" };
  vi.stubEnv("VITE_API_BASE_URL", "https://api.glodvaka.com/v1");
});

afterEach(() => {
  authState.currentUser = null;
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Firebase Patreon API account isolation", () => {
  it("uses the current account's Firebase token", async () => {
    const getIdToken = vi.fn(async () => "first-token");
    const request = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ connected: true }));
    vi.stubGlobal("fetch", request);

    const api = createFirebasePatreonApi(createUser(getIdToken));

    await expect(api.retrieve()).resolves.toEqual({ connected: true });
    expect(getIdToken).toHaveBeenCalledOnce();
    expect(request).toHaveBeenCalledWith(
      "https://api.glodvaka.com/v1/patreon",
      expect.objectContaining({
        headers: {
          Authorization: "Bearer first-token",
          Accept: "application/json",
        },
      }),
    );
  });

  it("rejects account changes during token acquisition before sending a request", async () => {
    const request = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", request);

    const api = createFirebasePatreonApi(
      createUser(async () => {
        authState.currentUser = { uid: "other-user" };
        return "first-token";
      }),
    );

    await expect(api.connect()).rejects.toThrow(
      "Authenticated account has changed",
    );
    expect(request).not.toHaveBeenCalled();
  });

  it("rejects a response when the account changed while the request was pending", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        authState.currentUser = null;
        return Response.json({ connected: true });
      }),
    );

    const api = createFirebasePatreonApi(createUser(async () => "first-token"));

    await expect(api.retrieve()).rejects.toThrow(
      "Authenticated account has changed",
    );
  });
});
