import { experienceForLevel, type ItemDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { createTestGame } from "../testing/game-fixtures";
import { testContent } from "../testing/test-content";
import { getPlayerCombatStats } from "./player-stats";

describe("player combat stats", () => {
  it("uses Constitution for maximum hitpoints", () => {
    const { character } = createTestGame();
    expect(
      getPlayerCombatStats(character, testContent.items).maxHitpoints,
    ).toBe(10);
    expect(
      getPlayerCombatStats(
        {
          ...character,
          skills: { ...character.skills, constitution: experienceForLevel(15) },
        },
        testContent.items,
      ).maxHitpoints,
    ).toBe(15);
  });
});
describe("Equipment combat statistics", () => {
  const items = {
    sword: {
      id: "sword",
      name: "Test Sword",
      stackable: false,
      category: "weapon",
      equipment: {
        kind: "weapon",
        slot: "main-hand",
        attackType: "melee",
        hands: 1,
        attackIntervalMs: 3_000,
        bonuses: {
          maxHit: 4,
          accuracy: 0.1,
        },
      },
    },
    helmet: {
      id: "helmet",
      name: "Test Helmet",
      stackable: false,
      category: "armour",
      equipment: {
        kind: "wearable",
        slot: "head",
        bonuses: {
          defense: {
            melee: 8,
            ranged: 4,
            magic: -2,
          },
        },
      },
    },
    ring: {
      id: "ring",
      name: "Test Ring",
      stackable: false,
      category: "jewellery",
      equipment: {
        kind: "wearable",
        slot: "ring",
        bonuses: {
          maxHit: 1,
          defense: {
            melee: 2,
            magic: 3,
          },
        },
      },
    },
  } satisfies Record<string, ItemDefinition>;

  it("preserves the unarmed combat baseline", () => {
    const { character } = createTestGame();

    expect(getPlayerCombatStats(character, items)).toMatchObject({
      maxHit: 2,
      accuracy: 0.8,
      attackIntervalMs: 2_500,
      defense: {
        melee: 0,
        ranged: 0,
        magic: 0,
      },
    });
  });

  it("combines weapon and accessory bonuses", () => {
    const { character } = createTestGame();

    const stats = getPlayerCombatStats(
      {
        ...character,
        equipment: {
          "main-hand": "sword",
          head: "helmet",
          ring: "ring",
        },
      },
      items,
    );

    expect(stats.maxHit).toBe(7);
    expect(stats.accuracy).toBeCloseTo(0.9);
    expect(stats.attackIntervalMs).toBe(3_000);

    expect(stats.defense).toEqual({
      melee: 10,
      ranged: 4,
      magic: 1,
    });
  });

  it("includes skill-level contributions", () => {
    const { character } = createTestGame();

    const stats = getPlayerCombatStats(
      {
        ...character,
        skills: {
          ...character.skills,
          attack: experienceForLevel(11),
          strength: experienceForLevel(11),
          defense: experienceForLevel(11),
        },
      },
      items,
    );

    expect(stats.maxHit).toBe(4);
    expect(stats.accuracy).toBeCloseTo(0.82);

    expect(stats.defense).toEqual({
      melee: 4,
      ranged: 4,
      magic: 4,
    });
  });

  it("caps accuracy at 100 percent", () => {
    const { character } = createTestGame();

    const stats = getPlayerCombatStats(
      {
        ...character,
        skills: {
          ...character.skills,
          attack: experienceForLevel(99),
        },
        equipment: {
          "main-hand": "sword",
        },
      },
      items,
    );

    expect(stats.accuracy).toBe(1);
  });
});

describe("Combat style integration", () => {
  it("applies styles after calculating skill bonuses", () => {
    const { character } = createTestGame();

    const trainedCharacter = {
      ...character,
      skills: {
        ...character.skills,
        strength: experienceForLevel(11),
      },
    };

    const base = getPlayerCombatStats(trainedCharacter, testContent.items);

    const aggressive = getPlayerCombatStats(
      trainedCharacter,
      testContent.items,
      "aggressive",
    );

    expect(aggressive.maxHit).toBeCloseTo(base.maxHit * 1.05);
  });
});
