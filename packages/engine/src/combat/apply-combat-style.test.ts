import type { CombatStats } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { applyCombatStyle } from "./apply-combat-style";

const stats: CombatStats = {
  maxHitpoints: 30,
  attackType: "melee",
  attackIntervalMs: 2_500,
  maxHit: 20,
  accuracy: 0.8,
  defense: {
    melee: 40,
    ranged: 20,
    magic: 10,
  },
};

describe("Combat styles", () => {
  it("increases accuracy when controlled", () => {
    const result = applyCombatStyle(stats, "controlled");

    expect(result.accuracy).toBeCloseTo(0.84);

    expect(result).toEqual({
      ...stats,
      accuracy: result.accuracy,
    });
  });

  it("increases maximum hit when aggressive", () => {
    const result = applyCombatStyle(stats, "aggressive");

    expect(result).toEqual({
      ...stats,
      maxHit: 21,
    });
  });

  it("increases defense ratings when defensive", () => {
    const result = applyCombatStyle(stats, "defensive");

    expect(result).toEqual({
      ...stats,
      defense: {
        melee: 42,
        ranged: 21,
        magic: 10.5,
      },
    });
  });

  it("caps controlled accuracy at 100 percent", () => {
    const result = applyCombatStyle(
      {
        ...stats,
        accuracy: 0.99,
      },
      "controlled",
    );

    expect(result.accuracy).toBe(1);
  });

  it("preserves fractional maximum hit bonuses", () => {
    const result = applyCombatStyle(
      {
        ...stats,
        maxHit: 2,
      },
      "aggressive",
    );

    expect(result.maxHit).toBeCloseTo(2.1);
  });

  it("does not worsen existing weaknesses", () => {
    const result = applyCombatStyle(
      {
        ...stats,
        defense: {
          melee: 40,
          ranged: 0,
          magic: -20,
        },
      },
      "defensive",
    );

    expect(result.defense).toEqual({
      melee: 42,
      ranged: 0,
      magic: -20,
    });
  });

  it("does not modify the original statistics", () => {
    const original = structuredClone(stats);

    applyCombatStyle(stats, "controlled");
    applyCombatStyle(stats, "aggressive");
    applyCombatStyle(stats, "defensive");

    expect(stats).toEqual(original);
  });
});
