export interface PatreonConnection {
  readonly connected: boolean;
}

export interface PatreonAuthorization {
  readonly authorizationUrl: string;
}

export type PatreonConnectionStatus =
  | "loading"
  | "connected"
  | "disconnected"
  | "offline"
  | "unavailable";

export type PatreonCallbackResult =
  | "connected"
  | "cancelled"
  | "invalid_state"
  | "invalid_callback"
  | "already_connected"
  | "provider_error";
