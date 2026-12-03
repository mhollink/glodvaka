import { gameContent } from "@glodvaka/content";
import { describe, expect, it } from "vitest";
import { getSkillUnlocks } from "./skill-unlocks";

describe("Skill unlocks", () => {
  it.each(["attack", "defense"])(
    "includes equipment unlocks for %s",
    (skillId) => {
      const unlocks = getSkillUnlocks(gameContent, skillId);

      expect(unlocks.some((unlock) => unlock.kind === "item")).toBe(true);
    },
  );

  it("includes every equipment skill requirement", () => {
    for (const item of Object.values(gameContent.items)) {
      for (const requirement of item.equipment?.requirements ?? []) {
        const unlocks = getSkillUnlocks(gameContent, requirement.skillId);

        expect(unlocks).toContainEqual({
          kind: "item",
          item,
          requiredLevel: requirement.level,
        });
      }
    }
  });
});
