import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { AccountLookup, MembershipStatus } from "../account-types";
import { MembershipSettings } from "./MembershipSettings";

function lookup(status: MembershipStatus): AccountLookup {
  return {
    status: "ready",
    account: {
      user: { id: 1 },
      patreon: { connected: false },
      membership: { status, verifiedAt: "2027-01-01T10:00:00Z" },
    },
  };
}

describe("membership settings", () => {
  it.each([
    ["active", "Your GLÓÐVAKA membership is active."],
    ["inactive", "No active GLÓÐVAKA membership detected."],
    ["unverifiable", "Your membership could not be verified at this time."],
  ] as const)(
    "displays %s independently of Patreon connection",
    (status, message) => {
      const html = renderToStaticMarkup(
        <MembershipSettings lookup={lookup(status)} />,
      );
      expect(html).toContain(message);
      expect(html).toContain("15 minutes");
      expect(html).toContain("Last verified:");
    },
  );

  it("does not display active membership when offline", () => {
    const html = renderToStaticMarkup(
      <MembershipSettings lookup={{ status: "offline" }} />,
    );
    expect(html).toContain("Connect to the internet to check your membership.");
    expect(html).not.toContain("Your GLÓÐVAKA membership is active.");
    expect(html).not.toContain("Last verified:");
  });
});
