import type {
  GameSave,
  QuestDefinition,
  QuestStageDefinition,
} from "@glodvaka/domain";
import {
  getQuestObjectiveDisplayProgress,
  type QuestObjectiveDisplayProgress,
} from "./quest-objectives";

export interface QuestStageProgress extends QuestStageDefinition {
  readonly objectives: readonly QuestObjectiveDisplayProgress[];
  readonly completed: boolean;
}

/** Presentation order only. All objectives can progress independently. */
export function getQuestStageProgress(
  state: GameSave,
  quest: QuestDefinition,
): readonly QuestStageProgress[] {
  const objectives = getQuestObjectiveDisplayProgress(state, quest);
  const byId = new Map(
    objectives.map((objective) => [objective.id, objective]),
  );
  const stages =
    quest.stages ??
    quest.objectives.map((objective) => ({
      id: objective.id,
      title: objective.description,
      objectiveIds: [objective.id],
    }));

  return stages.map((stage) => {
    const members = stage.objectiveIds.map((id) => {
      const objective = byId.get(id);
      if (!objective)
        throw new Error(`Unknown quest objective: ${quest.id}:${id}`);
      return objective;
    });
    return {
      ...stage,
      objectives: members,
      completed: members.every((objective) => objective.completed),
    };
  });
}
