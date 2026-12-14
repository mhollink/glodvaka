import type { GameSave } from "@glodvaka/domain";
import type { EffectContext } from "../progression/effect-context";
import { assertQuestInteraction, resolveQuest } from "./quest-access";
import { getTrackedObjectiveProgress } from "./quest-objectives";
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

  if (objective?.kind !== "speak-to-npc") {
    throw new Error(`Invalid dialogue objective: ${objectiveId}`);
  }

  assertQuestInteraction(state, context, objective.npcId);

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

  return {
    ...state,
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
