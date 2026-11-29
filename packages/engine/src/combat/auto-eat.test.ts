import { describe, expect, it } from "vitest";
import { autoEat } from "./auto-eat";

describe("Auto-eat", () => {
  it.each([
    {
      name: "does not eat above the threshold",
      hp: 13,
      available: 8,
      expected: { hitpoints: 13, consumed: 0 },
    },
    {
      name: "eats at the threshold",
      hp: 12,
      available: 8,
      expected: { hitpoints: 16, consumed: 1 },
    },
    {
      name: "eats below the threshold",
      hp: 10,
      available: 8,
      expected: { hitpoints: 14, consumed: 1 },
    },
    {
      name: "consumes multiple pieces of food",
      hp: 5,
      available: 8,
      expected: { hitpoints: 13, consumed: 2 },
    },
    {
      name: "only consumes available food",
      hp: 5,
      available: 1,
      expected: { hitpoints: 9, consumed: 1 },
    },
    {
      name: "does not eat without available food",
      hp: 5,
      available: 0,
      expected: { hitpoints: 5, consumed: 0 },
    },
    {
      name: "does not revive a defeated player",
      hp: 0,
      available: 8,
      expected: { hitpoints: 0, consumed: 0 },
    },
  ])("$name", ({ hp, available, expected }) => {
    expect(autoEat(hp, 24, 12, 4, available)).toEqual(expected);
  });

  it("does not heal beyond maximum hitpoints", () => {
    expect(autoEat(23, 24, 23, 10, 4)).toEqual({
      hitpoints: 24,
      consumed: 1,
    });
  });

  it("does not consume food at full health", () => {
    expect(autoEat(24, 24, 23, 4, 8)).toEqual({
      hitpoints: 24,
      consumed: 0,
    });
  });
});
