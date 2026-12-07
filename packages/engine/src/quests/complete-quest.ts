import {
  addCoins,
  awardSkillExperience,
  countInventoryItem,
  depositBankItems,
  type GameSave,
  maxHitpointsForCharacter,
  removeInventoryItem,
  withdrawBankItem,
} from "@glodvaka/domain";
import type { EffectContext } from "../progression/effect-context";
import { assertQuestInteraction, resolveQuest } from "./quest-access";
import {
  getQuestDeliveryItems,
  meetsQuestObjectives,
} from "./quest-objectives";
import { getQuestProgress } from "./quest-status";

export function completeQuest(
  state: GameSave,
  questId: string,
  context: EffectContext,
): GameSave {
  const quest = resolveQuest(questId, context);
  assertQuestInteraction(state, context, quest.completionNpcId);
  const progress = getQuestProgress(state, questId);
  if (progress?.status !== "active")
    throw new Error(`Quest '${quest.name}' is not active.`);
  if (!meetsQuestObjectives(state, quest))
    throw new Error(`Objectives for '${quest.name}' are not fulfilled.`);

  let backpack = state.character.backpack;
  let bank = state.bank;
  for (const { itemId, quantity } of getQuestDeliveryItems(quest)) {
    const fromBackpack = Math.min(
      quantity,
      countInventoryItem(backpack, itemId),
    );
    if (fromBackpack > 0)
      backpack = removeInventoryItem(backpack, itemId, fromBackpack);
    const fromBank = quantity - fromBackpack;
    if (fromBank > 0) bank = withdrawBankItem(bank, itemId, fromBank);
  }

  let character = { ...state.character, backpack };
  if (quest.rewards.coins !== undefined)
    character = addCoins(character, quest.rewards.coins);
  for (const { skillId, amount } of quest.rewards.experience ?? []) {
    if (!Object.hasOwn(context.content.skills, skillId))
      throw new Error(`Unknown reward skill: ${skillId}`);
    const updated = {
      ...character,
      skills: awardSkillExperience(character.skills, skillId, amount),
    };
    const gainedHitpoints =
      skillId === "constitution"
        ? maxHitpointsForCharacter(updated) -
          maxHitpointsForCharacter(character)
        : 0;
    character = {
      ...updated,
      currentHitpoints:
        character.currentHitpoints > 0
          ? character.currentHitpoints + gainedHitpoints
          : 0,
    };
  }
  for (const reward of quest.rewards.items ?? []) {
    if (!Object.hasOwn(context.content.items, reward.itemId)) {
      throw new Error(`Unknown quest reward item: ${reward.itemId}`);
    }
  }
  bank = depositBankItems(bank, quest.rewards.items ?? []);

  return {
    ...state,
    character,
    bank,
    quests: {
      ...state.quests,
      [questId]: {
        ...progress,
        status: "completed",
        completedAt: state.lastSimulatedAt,
      },
    },
  };
}
