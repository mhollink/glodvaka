import { PatreonApiError } from "./patreon-api-error";
import type { PatreonAuthorization, PatreonConnection } from "./patreon-types";

interface Dependencies {
  readonly baseUrl: string;
  readonly getIdToken: () => Promise<string>;
  readonly fetch: typeof fetch;
}

export function createPatreonApi(dependencies: Dependencies) {
  const baseUrl = dependencies.baseUrl.replace(/\/+$/, "");

  async function request(
    method: "GET" | "POST" | "DELETE",
    path: "/patreon" | "/patreon/connect",
    signal?: AbortSignal,
  ): Promise<Response> {
    if (!baseUrl) throw new Error("The Patreon API is not configured.");

    signal?.throwIfAborted();
    const token = await dependencies.getIdToken();
    signal?.throwIfAborted();

    const response = await dependencies.fetch(`${baseUrl}${path}`, {
      method,
      signal,
      cache: "no-store",
      redirect: "error",
      // Only the authorization start needs an HttpOnly browser-binding cookie.
      credentials: method === "POST" ? "include" : "omit",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    signal?.throwIfAborted();

    if (!response.ok) {
      const body: unknown = await response.json().catch(() => null);
      throw new PatreonApiError(response.status, body);
    }

    return response;
  }

  async function retrieve(signal?: AbortSignal): Promise<PatreonConnection> {
    const response = await request("GET", "/patreon", signal);
    const body: unknown = await response.json();

    if (!isRecord(body) || typeof body.connected !== "boolean") {
      throw new Error("Invalid Patreon connection response.");
    }

    return { connected: body.connected };
  }

  async function connect(signal?: AbortSignal): Promise<PatreonAuthorization> {
    const response = await request("POST", "/patreon/connect", signal);
    const body: unknown = await response.json();

    if (!isRecord(body) || typeof body.authorizationUrl !== "string") {
      throw new Error("Invalid Patreon authorization response.");
    }

    return {
      authorizationUrl: validateAuthorizationUrl(body.authorizationUrl),
    };
  }

  async function disconnect(signal?: AbortSignal): Promise<void> {
    const response = await request("DELETE", "/patreon", signal);

    if (response.status !== 204) {
      throw new Error("Invalid Patreon disconnection response.");
    }
  }

  return { retrieve, connect, disconnect };
}

export type PatreonApi = ReturnType<typeof createPatreonApi>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateAuthorizationUrl(value: string): string {
  const url = new URL(value);

  if (
    url.origin !== "https://www.patreon.com" ||
    url.pathname !== "/oauth2/authorize" ||
    url.username ||
    url.password ||
    url.hash ||
    url.searchParams.get("response_type") !== "code" ||
    !/^[a-f0-9]{64}$/.test(url.searchParams.get("state") ?? "")
  ) {
    throw new Error("Invalid Patreon authorization URL.");
  }

  return url.href;
}
