import { describe, expect, it, vi } from "vitest";
import { createPatreonApi } from "./patreon-api";
import { PatreonApiError } from "./patreon-api-error";

const baseUrl = "https://api.glodvaka.com/v1";
const authorizationUrl = `https://www.patreon.com/oauth2/authorize?response_type=code&state=${"a".repeat(64)}`;

function setup(response: Response) {
  const request = vi.fn<typeof fetch>().mockResolvedValue(response);
  const getIdToken = vi.fn(async () => "firebase-test-token");

  return {
    api: createPatreonApi({
      baseUrl: `${baseUrl}/`,
      getIdToken,
      fetch: request,
    }),
    request,
    getIdToken,
  };
}

describe("Patreon API", () => {
  it("includes credentials on the authorization request only", async () => {
    const { api, request } = setup(Response.json({ authorizationUrl }));

    await expect(api.connect()).resolves.toEqual({ authorizationUrl });
    expect(request).toHaveBeenCalledWith(
      `${baseUrl}/patreon/connect`,
      expect.objectContaining({
        method: "POST",
        credentials: "include",
        cache: "no-store",
        redirect: "error",
        headers: {
          Authorization: "Bearer firebase-test-token",
          Accept: "application/json",
        },
      }),
    );
  });

  it("disconnects without parsing the empty 204 response", async () => {
    const response = new Response(null, { status: 204 });
    const parse = vi.spyOn(response, "json");
    const { api, request } = setup(response);

    await expect(api.disconnect()).resolves.toBeUndefined();
    expect(parse).not.toHaveBeenCalled();
    expect(request).toHaveBeenCalledWith(
      `${baseUrl}/patreon`,
      expect.objectContaining({
        method: "DELETE",
        credentials: "omit",
      }),
    );
  });

  it.each([
    "https://www.patreon.com.evil.example/oauth2/authorize",
    "https://www.patreon.com@evil.example/oauth2/authorize",
    "https://evil.example/oauth2/authorize",
    "http://www.patreon.com/oauth2/authorize",
    "https://www.patreon.com/other",
    "https://www.patreon.com/oauth2/authorize?response_type=code",
    "javascript:alert(1)",
  ])("rejects unexpected authorization destinations: %s", async (url) => {
    const { api } = setup(Response.json({ authorizationUrl: url }));

    await expect(api.connect()).rejects.toThrow();
  });

  it("preserves structured API errors without treating them as a connection", async () => {
    const { api } = setup(
      Response.json({ error: "patreon_already_connected" }, { status: 409 }),
    );

    await expect(api.connect()).rejects.toMatchObject({
      name: "PatreonApiError",
      status: 409,
      code: "patreon_already_connected",
    });
  });

  it("handles non-JSON API failures", async () => {
    const { api } = setup(new Response("unavailable", { status: 503 }));

    await expect(api.connect()).rejects.toBeInstanceOf(PatreonApiError);
  });

  it("does not start a request after cancellation during token acquisition", async () => {
    const controller = new AbortController();
    const request = vi.fn<typeof fetch>();
    const api = createPatreonApi({
      baseUrl,
      getIdToken: async () => {
        controller.abort();
        return "firebase-test-token";
      },
      fetch: request,
    });

    await expect(api.connect(controller.signal)).rejects.toMatchObject({
      name: "AbortError",
    });
    expect(request).not.toHaveBeenCalled();
  });
});
