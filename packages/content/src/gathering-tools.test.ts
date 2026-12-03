import { describe, expect, it } from "vitest";
import { gameContent } from "./index";

const tiers = [
  ["brass", "birch", 1, 3, 1],
  ["iron", "oak", 15, 16, 5],
  ["steel", "willow", 30, 31, 30],
  ["silversteel", "pine", 40, 41, 40],
  ["black-iron", "yew", 50, 51, 50],
  ["frostsilver", "ironwood", 60, 61, 60],
  ["embersteel", "elderwood", 75, 76, 75],
] as const;

describe("craftable gathering tools", () => {
  it.each(tiers)(
    "%s uses a %s handle",
    (metal, wood, gatheringLevel, smithingLevel, woodworkingLevel) => {
      const handleId = `${wood}-handle`;
      expect(gameContent.items[handleId]?.stackable).toBe(false);
      expect(gameContent.activities[`craft-${handleId}`]).toMatchObject({
        kind: "production",
        skillId: "woodworking",
        requiredFacility: ["workshop"],
        requirements: [{ skillId: "woodworking", level: woodworkingLevel }],
        inputs: [{ itemId: `${wood}-plank`, quantity: 1 }],
        outputs: [{ itemId: handleId, quantity: 1 }],
      });

      for (const type of ["pickaxe", "hatchet"] as const) {
        const itemId =
          metal === "brass" && type === "hatchet"
            ? "brass-axe"
            : `${metal}-${type}`;
        const skillId = type === "pickaxe" ? "mining" : "woodcutting";
        expect(gameContent.items[itemId]).toMatchObject({
          stackable: false,
          equipment: {
            kind: "tool",
            slot: "tool",
            skillId,
            requirements: [{ skillId, level: gatheringLevel }],
          },
        });
        expect(gameContent.activities[`smith-${itemId}`]).toMatchObject({
          kind: "production",
          skillId: "smithing",
          requiredFacility: ["forge"],
          requirements: [{ skillId: "smithing", level: smithingLevel }],
          inputs: [
            { itemId: handleId, quantity: 1 },
            { itemId: `${metal}-ingot`, quantity: 2 },
          ],
          outputs: [{ itemId, quantity: 1 }],
        });
      }
    },
  );
});
