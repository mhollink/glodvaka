import { describe, expect, it } from "vitest";
import {
  getPatreonCallbackFeedback,
  readPatreonCallback,
} from "./patreon-callback";

describe("Patreon callback feedback", () => {
  it("consumes only the Patreon parameter and preserves other query parameters", () => {
    const params = new URLSearchParams(
      "patreon=connected&tab=account&other=1&other=2",
    );
    const callback = readPatreonCallback(params);

    expect(callback?.result).toBe("connected");
    expect(callback?.remainingParams.toString()).toBe(
      "tab=account&other=1&other=2",
    );
    expect(params.get("patreon")).toBe("connected");
  });

  it("ignores missing results", () => {
    expect(readPatreonCallback(new URLSearchParams("tab=account"))).toBeNull();
  });

  it("handles unrecognized callback results without rendering the value", () => {
    const callback = readPatreonCallback(
      new URLSearchParams("patreon=unexpected"),
    );
    expect(callback?.result).toBe("invalid_callback");
    expect(callback?.remainingParams.has("patreon")).toBe(false);
  });

  it("confirms successful authorization only if the current account is connected", () => {
    expect(getPatreonCallbackFeedback("connected", "connected").severity).toBe(
      "success",
    );
    expect(
      getPatreonCallbackFeedback("connected", "disconnected").severity,
    ).toBe("warning");
  });

  it.each(["loading", "unavailable", "offline", "signed-out"] as const)(
    "does not grant a connection from a callback parameter when %s",
    (status) => {
      expect(getPatreonCallbackFeedback("connected", status).severity).not.toBe(
        "success",
      );
    },
  );

  it.each([
    "cancelled",
    "invalid_state",
    "invalid_callback",
    "already_connected",
    "provider_error",
  ] as const)("returns feedback for %s", (result) => {
    expect(getPatreonCallbackFeedback(result, "disconnected").message).not.toBe(
      "",
    );
  });
});
