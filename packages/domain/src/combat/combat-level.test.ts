import { describe, expect, it } from "vitest";
import { getCombatLevel } from "./combat-level";
import type { CombatStats } from "./combat-stats";

const baseStats: CombatStats = {
  maxHitpoints: 50,
  attackType: "melee",
  attackIntervalMs: 2_000,
  maxHit: 3,
  accuracy: 1,
  defense: {
    melee: 0,
    ranged: 0,
    magic: 0,
  },
};

describe("getCombatLevel", () => {
  it("calculates the combat level", () => {
    expect(getCombatLevel(baseStats)).toBe(50);
  });

  it.each([
    {
      name: "increased hitpoints",
      overrides: { maxHitpoints: 200 },
      expected: 100,
    },
    {
      name: "increased maximum hit",
      overrides: { maxHit: 15 },
      expected: 100,
    },
    {
      name: "reduced accuracy",
      overrides: { accuracy: 0.25 },
      expected: 25,
    },
    {
      name: "slower attacks",
      overrides: { attackIntervalMs: 8_000 },
      expected: 25,
    },
    {
      name: "faster attacks",
      overrides: { attackIntervalMs: 500 },
      expected: 100,
    },
    {
      name: "increased defense",
      overrides: {
        defense: {
          melee: 300,
          ranged: 300,
          magic: 300,
        },
      },
      expected: 100,
    },
    {
      name: "negative defense",
      overrides: {
        defense: {
          melee: -75,
          ranged: -75,
          magic: -75,
        },
      },
      expected: 25,
    },
  ] satisfies readonly {
    name: string;
    overrides: Partial<CombatStats>;
    expected: number;
  }[])("calculates combat level with $name", ({ overrides, expected }) => {
    expect(
      getCombatLevel({
        ...baseStats,
        ...overrides,
      }),
    ).toBe(expected);
  });

  it("uses the average of all defense ratings", () => {
    const balanced = getCombatLevel({
      ...baseStats,
      defense: {
        melee: 100,
        ranged: 100,
        magic: 100,
      },
    });

    const specialized = getCombatLevel({
      ...baseStats,
      defense: {
        melee: 300,
        ranged: 0,
        magic: 0,
      },
    });

    expect(balanced).toBe(71);
    expect(specialized).toBe(balanced);
  });

  it.each([
    { maxHitpoints: 25, expected: 35 },
    { maxHitpoints: 40, expected: 45 },
  ])(
    "rounds combat level to the nearest integer",
    ({ maxHitpoints, expected }) => {
      expect(
        getCombatLevel({
          ...baseStats,
          maxHitpoints,
        }),
      ).toBe(expected);
    },
  );

  it("returns a minimum combat level of one", () => {
    expect(
      getCombatLevel({
        ...baseStats,
        accuracy: 0,
      }),
    ).toBe(1);
  });

  it.each(["melee", "ranged", "magic"] as const)(
    "calculates the same combat level for %s attacks",
    (attackType) => {
      expect(
        getCombatLevel({
          ...baseStats,
          attackType,
        }),
      ).toBe(50);
    },
  );

  it("returns a valid combat level for extreme weaknesses", () => {
    expect(
      getCombatLevel({
        ...baseStats,
        defense: {
          melee: -150,
          ranged: -150,
          magic: -150,
        },
      }),
    ).toBe(1);
  });
});
