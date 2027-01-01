import type { AccountInformation } from "./account-types";

interface Dependencies {
  readonly baseUrl: string;
  readonly getIdToken: () => Promise<string>;
  readonly fetch: typeof fetch;
}

export class AccountApiError extends Error {
  public readonly status: number;

  constructor(status: number) {
    super(`Account request failed (${status})`);
    this.name = "AccountApiError";
    this.status = status;
  }
}

export function getAccountLookupErrorMessage(error: unknown): string {
  if (error instanceof AccountApiError && error.status === 401) {
    return "Your session has expired. Please sign in again.";
  }

  return "Account status is currently unavailable. Please try again.";
}

export function createAccountApi(dependencies: Dependencies) {
  const baseUrl = dependencies.baseUrl.replace(/\/+$/, "");

  async function retrieve(signal?: AbortSignal): Promise<AccountInformation> {
    if (!baseUrl) throw new Error("The account API is not configured.");

    signal?.throwIfAborted();
    const token = await dependencies.getIdToken();
    signal?.throwIfAborted();

    const response = await dependencies.fetch(`${baseUrl}/whoami`, {
      method: "GET",
      signal,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    signal?.throwIfAborted();
    if (!response.ok) throw new AccountApiError(response.status);

    const body: unknown = await response.json();
    signal?.throwIfAborted();
    return parseAccountInformation(body);
  }

  return { retrieve };
}

export type AccountApi = ReturnType<typeof createAccountApi>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseAccountInformation(body: unknown): AccountInformation {
  if (
    !isRecord(body) ||
    !isRecord(body.user) ||
    typeof body.user.id !== "number" ||
    !Number.isSafeInteger(body.user.id) ||
    body.user.id < 1 ||
    !isRecord(body.patreon) ||
    typeof body.patreon.connected !== "boolean" ||
    !isRecord(body.membership)
  ) {
    throw new Error("Invalid account response.");
  }

  const { status, verifiedAt } = body.membership;
  if (
    (status !== "active" &&
      status !== "inactive" &&
      status !== "unverifiable") ||
    (verifiedAt !== null &&
      (typeof verifiedAt !== "string" ||
        !Number.isFinite(Date.parse(verifiedAt)))) ||
    (status !== "unverifiable" && verifiedAt === null)
  ) {
    throw new Error("Invalid membership response.");
  }

  return {
    user: { id: body.user.id },
    patreon: { connected: body.patreon.connected },
    membership: { status, verifiedAt },
  };
}
