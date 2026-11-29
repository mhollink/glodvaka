import { experienceForLevel } from "@runemark/domain";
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
