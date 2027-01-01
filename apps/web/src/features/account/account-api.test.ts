import { describe, expect, it, vi } from "vitest";
import { createAccountApi } from "./account-api";
import type { AccountInformation } from "./account-types";

const baseUrl = "https://api.glodvaka.com/v1";
const verifiedAt = "2027-01-01T10:00:00+00:00";
const active: AccountInformation = {
  user: { id: 1 },
  patreon: { connected: false },
  membership: { status: "active", verifiedAt },
};

function setup(response: Response) {
  const request = vi.fn<typeof fetch>().mockResolvedValue(response);
  const api = createAccountApi({
    baseUrl: `${baseUrl}/`,
    getIdToken: async () => "firebase-test-token",
    fetch: request,
  });
  return { api, request };
}

describe("account API", () => {
  it("retrieves membership and Patreon connection in a single authenticated request", async () => {
    const { api, request } = setup(Response.json(active));
    const signal = new AbortController().signal;
    await expect(api.retrieve(signal)).resolves.toEqual(active);

    expect(request).toHaveBeenCalledOnce();
    expect(request).toHaveBeenCalledWith(
      `${baseUrl}/whoami`,
      expect.objectContaining({
        method: "GET",
        signal,
        cache: "no-store",
        redirect: "error",
        credentials: "omit",
        headers: {
          Authorization: "Bearer firebase-test-token",
          Accept: "application/json",
        },
      }),
    );
  });

  it.each([
    { status: "active", verifiedAt },
    { status: "inactive", verifiedAt },
    { status: "unverifiable", verifiedAt: null },
    { status: "unverifiable", verifiedAt },
  ])("preserves membership status %j", async (membership) => {
    const body = { ...active, patreon: { connected: true }, membership };
    await expect(setup(Response.json(body)).api.retrieve()).resolves.toEqual(
      body,
    );
  });

  it.each([
    null,
    {},
    { ...active, user: { id: 0 } },
    { ...active, user: { id: "1" } },
    { ...active, patreon: { connected: "false" } },
    { ...active, membership: { status: "member", verifiedAt } },
    { ...active, membership: { status: "active", verifiedAt: null } },
    { ...active, membership: { status: "inactive", verifiedAt: 12 } },
    {
      ...active,
      membership: { status: "unverifiable", verifiedAt: "invalid" },
    },
    { ...active, membership: { status: "inactive" } },
  ])("rejects malformed account data: %j", async (body) => {
    await expect(setup(Response.json(body)).api.retrieve()).rejects.toThrow();
  });

  it.each([401, 503])(
    "rejects HTTP %s, not an inactive membership",
    async (status) => {
      const { api } = setup(new Response("unavailable", { status }));
      await expect(api.retrieve()).rejects.toMatchObject({
        status,
        name: "AccountApiError",
      });
    },
  );

  it("does not fetch after cancellation during token acquisition", async () => {
    const controller = new AbortController();
    const request = vi.fn<typeof fetch>();
    const api = createAccountApi({
      baseUrl,
      getIdToken: async () => {
        controller.abort();
        return "token";
      },
      fetch: request,
    });

    await expect(api.retrieve(controller.signal)).rejects.toMatchObject({
      name: "AbortError",
    });
    expect(request).not.toHaveBeenCalled();
  });

  it("discards a response cancelled during JSON parsing", async () => {
    const controller = new AbortController();
    const response = Response.json(active);
    vi.spyOn(response, "json").mockImplementation(async () => {
      controller.abort();
      return active;
    });

    await expect(
      setup(response).api.retrieve(controller.signal),
    ).rejects.toMatchObject({
      name: "AbortError",
    });
  });
});
