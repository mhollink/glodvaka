export type MembershipStatus = "active" | "inactive" | "unverifiable";

export interface MembershipInformation {
  readonly status: MembershipStatus;
  readonly verifiedAt: string | null;
}

export interface AccountInformation {
  readonly user: { readonly id: number };
  readonly patreon: { readonly connected: boolean };
  readonly membership: MembershipInformation;
}

export type AccountLookup =
  | { readonly status: "loading" | "offline" }
  | { readonly status: "ready"; readonly account: AccountInformation }
  | { readonly status: "unavailable"; readonly error: string };
