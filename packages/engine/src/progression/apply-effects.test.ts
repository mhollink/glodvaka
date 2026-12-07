import { describe, expect, it } from "vitest";
import { createTestGame } from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { applyEffects as executeEffects } from "./apply-effects";

function applyEffects(
  state: Parameters<typeof executeEffects>[0],
  effects: Parameters<typeof executeEffects>[1],
) {
  return executeEffects(state, effects, { content: testContent });
}

describe("Progression effects", () => {
  it("sets a progression flag", () => {
    const game = createTestGame();

    const result = applyEffects(game, [
      {
        kind: "set-flag",
        flagId: "test-flag",
      },
    ]);

    expect(result.progressionFlags).toEqual({
      "test-flag": true,
    });

    expect(game.progressionFlags).toEqual({});
  });

  it("preserves existing flags", () => {
    const game = {
      ...createTestGame(),
      progressionFlags: {
        existing: true,
      } as const,
    };

    const result = applyEffects(game, [
      {
        kind: "set-flag",
        flagId: "new-flag",
      },
    ]);

    expect(result.progressionFlags).toEqual({
      existing: true,
      "new-flag": true,
    });
  });

  it("does not modify state when a flag is already set", () => {
    const game = {
      ...createTestGame(),
      progressionFlags: {
        existing: true,
      } as const,
    };

    const result = applyEffects(game, [
      {
        kind: "set-flag",
        flagId: "existing",
      },
    ]);

    expect(result).toBe(game);
  });

  it("rejects empty flag identifiers", () => {
    expect(() =>
      applyEffects(createTestGame(), [
        {
          kind: "set-flag",
          flagId: " ",
        },
      ]),
    ).toThrow();
  });
});
