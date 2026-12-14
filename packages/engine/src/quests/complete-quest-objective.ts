import type { GameSave, QuestDefinition } from "@glodvaka/domain";
import type { EffectContext } from "../progression/effect-context";
import { consumeQuestItems } from "./consume-quest-items";
import { assertQuestInteraction, resolveQuest } from "./quest-access";
import {
  getAvailableQuestItemQuantity,
  getDeliveryItemQuantities,
  getTrackedObjectiveProgress,
} from "./quest-objectives";
import { isQuestObjectiveActive } from "./quest-stages";
import { getQuestProgress } from "./quest-status";

export function completeQuestObjective(
  state: GameSave,
  questId: string,
  objectiveId: string,
  context: EffectContext,
): GameSave {
  const quest = resolveQuest(questId, context);
  const objective = quest.objectives.find((entry) => entry.id === objectiveId);

  const npcId =
    objective?.kind === "speak-to-npc" || objective?.kind === "deliver-items"
      ? objective.npcId
      : undefined;
  if (!objective || npcId === undefined) {
    throw new Error(`Invalid dialogue objective: ${objectiveId}`);
  }

  assertQuestInteraction(state, context, npcId);

  const progress = getQuestProgress(state, questId);

  if (progress?.status !== "active") {
    return state;
  }

  if (getTrackedObjectiveProgress(state, questId, objectiveId) >= 1) {
    return state;
  }
  if (!isQuestObjectiveActive(state, quest, objectiveId)) {
    throw new Error("This quest objective is not active yet.");
  }

  const delivered =
    objective.kind === "deliver-items"
      ? consumeQuestItems(state, objective.items)
      : state;
  return {
    ...delivered,
    quests: {
      ...state.quests,
      [questId]: {
        ...progress,
        objectiveProgress: {
          ...progress.objectiveProgress,
          [objectiveId]: 1,
        },
      },
    },
  };
}

/** Suitable as a dialogue-choice requirement; NPC presence is checked on execution. */
export function isQuestObjectiveReady(
  state: GameSave,
  quest: QuestDefinition,
  objectiveId: string,
): boolean {
  if (
    !isQuestObjectiveActive(state, quest, objectiveId) ||
    getTrackedObjectiveProgress(state, quest.id, objectiveId) >= 1
  )
    return false;
  const objective = quest.objectives.find((entry) => entry.id === objectiveId);
  if (objective?.kind === "speak-to-npc") return true;
  if (objective?.kind !== "deliver-items" || objective.npcId === undefined)
    return false;
  return getDeliveryItemQuantities(objective.items).every(
    ({ itemId, quantity }) =>
      getAvailableQuestItemQuantity(state, itemId) >= quantity,
  );
}
