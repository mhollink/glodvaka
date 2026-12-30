export class PatreonApiError extends Error {
  public readonly status: number;
  public readonly code: string | null;

  constructor(status: number, body: unknown) {
    super(`Patreon request failed (${status})`);
    this.name = "PatreonApiError";
    this.status = status;
    this.code =
      typeof body === "object" &&
      body !== null &&
      "error" in body &&
      typeof body.error === "string"
        ? body.error
        : null;
  }
}

export class PatreonNavigationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PatreonNavigationError";
  }
}

export function getPatreonErrorMessage(error: unknown): string {
  if (error instanceof PatreonNavigationError) {
    return error.message;
  }

  if (error instanceof PatreonApiError) {
    if (error.status === 401) {
      return "Your session has expired. Please sign in again.";
    }

    if (error.code === "patreon_already_connected") {
      return "A Patreon account is already connected. Check your connection status.";
    }

    if (error.status === 403) {
      return "You are not authorized to manage this connection.";
    }
  }

  return "Patreon connection management is currently unavailable. Please try again.";
}
