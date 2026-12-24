import {
  addCoins,
  awardSkillExperience,
  depositBankItems,
  type GameSave,
  maxHitpointsForCharacter,
} from "@glodvaka/domain";
import type { EffectContext } from "../progression/effect-context";
import { consumeQuestItems } from "./consume-quest-items";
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

  const delivered = consumeQuestItems(state, getQuestDeliveryItems(quest));
  let bank = delivered.bank;
  let character = delivered.character;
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
  const completionRewards = (quest.rewards.items ?? []).filter(
    (reward) => !reward.givenDuringQuest,
  );
  bank = depositBankItems(bank, completionRewards);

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
