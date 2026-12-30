import type {
  PatreonCallbackResult,
  PatreonConnectionStatus,
} from "./patreon-types";

interface Callback {
  readonly result: PatreonCallbackResult;
  readonly remainingParams: URLSearchParams;
}

export function readPatreonCallback(params: URLSearchParams): Callback | null {
  const value = params.get("patreon");

  if (value === null) return null;

  const remainingParams = new URLSearchParams(params);
  remainingParams.delete("patreon");

  return {
    result: parseResult(value),
    remainingParams,
  };
}

function parseResult(value: string): PatreonCallbackResult {
  switch (value) {
    case "connected":
    case "cancelled":
    case "invalid_state":
    case "invalid_callback":
    case "already_connected":
    case "provider_error":
      return value;
    default:
      return "invalid_callback";
  }
}

export function getPatreonCallbackFeedback(
  result: PatreonCallbackResult,
  status: PatreonConnectionStatus | "signed-out",
): { severity: "success" | "info" | "warning" | "error"; message: string } {
  switch (result) {
    case "connected":
      // A URL parameter is feedback, not evidence that an account is linked.
      switch (status) {
        case "connected":
          return {
            severity: "success",
            message: "Your Patreon account is connected to GLÓÐVAKA.",
          };
        case "disconnected":
          return {
            severity: "warning",
            message:
              "No Patreon connection was found for your current account.",
          };
        case "signed-out":
          return {
            severity: "info",
            message: "Sign in to verify your Patreon connection.",
          };
        default:
          return {
            severity: "info",
            message:
              "Patreon authorization completed. Your connection has not yet been verified.",
          };
      }
    case "cancelled":
      return {
        severity: "info",
        message: "Patreon authorization was cancelled.",
      };
    case "invalid_state":
      return {
        severity: "warning",
        message:
          "Your authorization request is no longer valid. Please try again in the same browser.",
      };
    case "invalid_callback":
      return {
        severity: "error",
        message:
          "Patreon authorization could not be completed. Please try again.",
      };
    case "already_connected":
      return {
        severity: "warning",
        message: "The Patreon or GLÓÐVAKA account is already connected.",
      };
    case "provider_error":
      return {
        severity: "warning",
        message:
          "Patreon could not complete the authorization. Please try again later.",
      };
  }
}
