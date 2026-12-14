import {
  addCoins,
  type ItemId,
  type ItemQuantity,
  type LootNode,
  questItemReceivedFlag,
} from "@glodvaka/domain";
import { resolveLoot } from "../../loot/resolve-loot";
import { storeLoot } from "../../loot/store-loot";
import { meetsRequirements } from "../../progression/requirements";
import { getAvailableQuestItemQuantity } from "../../quests/quest-objectives";
import { type ActivityRuntime, getActivityState } from "./activity-runtime";
import { recordItems } from "./activity-summary";

export function collectLoot(
  runtime: ActivityRuntime,
  rewards: LootNode,
): readonly ItemQuantity[] {
  const rolled = new Set<ItemId>();
  const loot = resolveLoot(
    rewards,
    runtime.content,
    runtime.randomState,
    new Set(),
    {
      rolled,
      isEligible: (node) => {
        const state = getActivityState(runtime);
        const flag = questItemReceivedFlag(node.itemId);
        return (
          !Object.hasOwn(state.progressionFlags, flag) &&
          getAvailableQuestItemQuantity(state, node.itemId) === 0 &&
          meetsRequirements(state, node.requirements, runtime.content)
        );
      },
    },
  );
  const stored = storeLoot(
    runtime.character.backpack,
    runtime.content,
    loot.drops,
  );
  runtime.randomState = loot.randomState;
  runtime.character = addCoins(
    {
      ...runtime.character,
      backpack: stored.inventory,
    },
    loot.coins,
  );
  runtime.summary.coinsGained += loot.coins;
  recordItems(runtime.summary.itemsGained, stored.accepted);
  for (const { itemId } of stored.accepted) {
    if (rolled.has(itemId)) {
      runtime.progressionFlags = {
        ...runtime.progressionFlags,
        [questItemReceivedFlag(itemId)]: true,
      };
    }
  }
  return stored.accepted;
}
