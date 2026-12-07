import type { GameSave } from "@glodvaka/domain";
import type { EffectContext } from "../progression/effect-context";
import { meetsRequirements } from "../progression/requirements";
import { assertQuestInteraction, resolveQuest } from "./quest-access";
import { getQuestStatus } from "./quest-status";

export function startQuest(
  state: GameSave,
  questId: string,
  context: EffectContext,
): GameSave {
  const quest = resolveQuest(questId, context);
  assertQuestInteraction(state, context, quest.startNpcId);
  if (getQuestStatus(state, questId) !== "not-started") {
    throw new Error(`Quest '${quest.name}' has already been started.`);
  }
  if (!meetsRequirements(state, quest.requirements, context.content)) {
    throw new Error(`Requirements for '${quest.name}' are not met.`);
  }
  return {
    ...state,
    quests: {
      ...state.quests,
      [questId]: {
        status: "active",
        startedAt: state.lastSimulatedAt,
        objectiveProgress: {},
      },
    },
  };
}
