import type { GatheringActivityDefinition, LootNode } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { gameContent } from "./index";

const gemstones = [
  ["uncut-garnet", 350],
  ["uncut-jasper", 250],
  ["uncut-sapphire", 150],
  ["uncut-ruby", 100],
  ["uncut-emerald", 75],
  ["uncut-amethyst", 40],
  ["uncut-hrimstone", 25],
  ["uncut-emberstone", 10],
] as const;

const herbs = [
  ["yarrow", 350],
  ["mugwort", 250],
  ["valerian", 150],
  ["silverleaf", 100],
  ["moonwort", 75],
  ["spiritroot", 40],
  ["hrimleaf", 25],
  ["emberbloom", 10],
] as const;

function weightedRewards(
  items: readonly (readonly [string, number])[],
): Extract<LootNode, { kind: "weighted" }> {
  return {
    kind: "weighted",
    entries: items.map(([itemId, weight]) => ({
      weight,
      reward: { kind: "fixed", drops: [{ itemId, quantity: 1 }] },
    })),
  };
}

function conditional(oneIn: number, success: LootNode): LootNode {
  return { kind: "conditional", oneIn, success, failure: { kind: "nothing" } };
}

function table(tableId: string): LootNode {
  return { kind: "table", tableId };
}

const gathering = Object.values(gameContent.activities).filter(
  (activity): activity is GatheringActivityDefinition =>
    activity.kind === "gathering",
);

describe("gathering secondary loot", () => {
  it("defines the shared gemstone weights without a level restriction", () => {
    expect(gameContent.lootTables["mining-gems"]).toEqual({
      id: "mining-gems",
      ...weightedRewards(gemstones),
    });
  });

  it("defines the shared herb table with a one-in-ten roll", () => {
    expect(gameContent.lootTables["foraging-herbs"]).toEqual({
      id: "foraging-herbs",
      ...conditional(10, weightedRewards(herbs)),
    });
  });

  it("defines the shared root table with a one-in-300 roll", () => {
    expect(gameContent.lootTables["woodcutting-roots"]).toEqual({
      id: "woodcutting-roots",
      ...conditional(300, {
        kind: "fixed",
        drops: [{ itemId: "root-of-yggdrasil", quantity: 1 }],
      }),
    });
  });

  it("makes only the root stackable", () => {
    for (const [itemId] of [...gemstones, ...herbs]) {
      expect(gameContent.items[itemId]?.stackable, itemId).toBe(false);
    }
    expect(gameContent.items["root-of-yggdrasil"]?.stackable).toBe(true);
  });

  it("uses the intended secondary roll for each gathering activity", () => {
    for (const activity of gathering) {
      let secondary: LootNode | undefined;
      switch (activity.skillId) {
        case "mining": {
          const oneIn =
            activity.id === "mine-copper" || activity.id === "mine-zinc"
              ? 250
              : activity.id === "mine-iron"
                ? 150
                : 100;
          secondary = conditional(oneIn, table("mining-gems"));
          break;
        }
        case "woodcutting":
          secondary = table("woodcutting-roots");
          break;
        case "foraging":
          if (activity.id !== "gather-wheat") {
            secondary = table("foraging-herbs");
          }
          break;
      }

      const rewards = (
        activity.rewards.kind === "all"
          ? activity.rewards.rewards
          : [activity.rewards]
      ).filter((reward) => reward.kind !== "quest-item");

      // Rare loot has priority if the backpack has only one free slot.
      // All other rewards must still be guaranteed fixed primary drops.
      if (secondary) {
        expect(rewards[0], activity.id).toEqual(secondary);
      }
      const primary = rewards.slice(secondary ? 1 : 0);
      expect(primary.length, activity.id).toBeGreaterThan(0);
      for (const reward of primary) {
        expect(reward.kind, activity.id).toBe("fixed");
      }
    }
  });
});
