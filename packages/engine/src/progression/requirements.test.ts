import { describe, expect, it } from "vitest";
import { createTestGame } from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { meetsRequirements as evaluateRequirements } from "./requirements";

function meetsRequirements(
  state: Parameters<typeof evaluateRequirements>[0],
  requirements?: Parameters<typeof evaluateRequirements>[1],
) {
  return evaluateRequirements(state, requirements, testContent);
}

describe("Progression requirements", () => {
  it("accepts absent requirements", () => {
    expect(meetsRequirements(createTestGame())).toBe(true);
  });

  it("accepts empty requirements", () => {
    expect(meetsRequirements(createTestGame(), [])).toBe(true);
  });

  it("rejects missing flags", () => {
    expect(
      meetsRequirements(createTestGame(), [
        { kind: "flag", flagId: "missing" },
      ]),
    ).toBe(false);
  });

  it("accepts existing flags", () => {
    const game = {
      ...createTestGame(),
      progressionFlags: {
        discovered: true,
      } as const,
    };

    expect(
      meetsRequirements(game, [{ kind: "flag", flagId: "discovered" }]),
    ).toBe(true);
  });

  it("requires every flag to be present", () => {
    const game = {
      ...createTestGame(),
      progressionFlags: {
        discovered: true,
      } as const,
    };

    expect(
      meetsRequirements(game, [
        { kind: "flag", flagId: "discovered" },
        { kind: "flag", flagId: "missing" },
      ]),
    ).toBe(false);
  });
});
