import { addInventoryItem, experienceForLevel } from "@glodvaka/domain";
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

describe("Skill and item requirements", () => {
  it.each([
    [2, false],
    [3, true],
    [4, true],
  ] as const)("checks a level %i against level 3", (level, expected) => {
    const initial = createTestGame();
    const game = {
      ...initial,
      character: {
        ...initial.character,
        skills: {
          ...initial.character.skills,
          mining: experienceForLevel(level),
        },
      },
    };
    expect(
      meetsRequirements(game, [
        { kind: "skill-level", skillId: "mining", level: 3 },
      ]),
    ).toBe(expected);
  });

  it("rejects unknown skills and items", () => {
    const game = createTestGame();
    expect(
      meetsRequirements(game, [
        { kind: "skill-level", skillId: "unknown-skill", level: 1 },
      ]),
    ).toBe(false);
    expect(
      meetsRequirements(game, [
        {
          kind: "has-items",
          items: [{ itemId: "unknown-item", quantity: 1 }],
        },
      ]),
    ).toBe(false);
  });

  it("combines backpack and bank quantities without consuming items", () => {
    const initial = createTestGame();
    const log = testContent.items["birch-log"];
    if (!log) throw new Error("Missing test item");
    const game = {
      ...initial,
      character: {
        ...initial.character,
        backpack: addInventoryItem(initial.character.backpack, log, 2),
      },
      bank: { items: { "birch-log": 3, "copper-ore": 1 } },
    };
    const original = structuredClone(game);

    expect(
      meetsRequirements(game, [
        {
          kind: "has-items",
          items: [
            { itemId: "birch-log", quantity: 5 },
            { itemId: "copper-ore", quantity: 1 },
          ],
        },
      ]),
    ).toBe(true);
    expect(
      meetsRequirements(game, [
        {
          kind: "has-items",
          items: [{ itemId: "birch-log", quantity: 6 }],
        },
      ]),
    ).toBe(false);
    expect(
      meetsRequirements(game, [
        {
          kind: "has-items",
          items: [
            { itemId: "birch-log", quantity: 5 },
            { itemId: "copper-ore", quantity: 2 },
          ],
        },
      ]),
    ).toBe(false);
    expect(game).toEqual(original);
  });

  it("combines skill, item and flag requirements with AND semantics", () => {
    const game = {
      ...createTestGame(),
      bank: { items: { "birch-log": 1 } },
      progressionFlags: { introduced: true } as const,
    };
    const requirements = [
      { kind: "flag", flagId: "introduced" },
      { kind: "skill-level", skillId: "mining", level: 1 },
      {
        kind: "has-items",
        items: [{ itemId: "birch-log", quantity: 1 }],
      },
    ] as const;
    expect(meetsRequirements(game, requirements)).toBe(true);
    expect(
      meetsRequirements({ ...game, progressionFlags: {} }, requirements),
    ).toBe(false);
    expect(
      meetsRequirements({ ...game, bank: { items: {} } }, requirements),
    ).toBe(false);
  });
});
