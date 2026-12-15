import { describe, expect, it } from "vitest";
import { gameContent } from "../game-content";
import { quests } from "./index";

describe("Quest reward balance", () => {
  it("reimburses the full base value of consumed tradeable items", () => {
    for (const quest of quests) {
      let deliveryValue = 0;
      for (const objective of quest.objectives) {
        if (objective.kind !== "deliver-items") continue;
        for (const { itemId, quantity } of objective.items) {
          const item = gameContent.items[itemId];
          if (!item) throw new Error(`Unknown quest delivery item: ${itemId}`);
          deliveryValue += (item.value ?? 0) * quantity;
        }
      }
      expect(quest.rewards.coins ?? 0, quest.id).toBeGreaterThanOrEqual(
        deliveryValue,
      );
    }
  });
});
