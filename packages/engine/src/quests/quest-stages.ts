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

/** Explicit stages are ordered; objectives within a stage progress in parallel. */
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

/** Ungrouped quests retain their existing parallel objective semantics. */
export function getActiveQuestStage(
  state: GameSave,
  quest: QuestDefinition,
): QuestStageProgress | undefined {
  if (!quest.stages || state.quests[quest.id]?.status !== "active")
    return undefined;
  return getQuestStageProgress(state, quest).find((stage) => !stage.completed);
}

export function isQuestObjectiveActive(
  state: GameSave,
  quest: QuestDefinition,
  objectiveId: string,
): boolean {
  if (state.quests[quest.id]?.status !== "active") return false;
  if (!quest.stages)
    return quest.objectives.some((objective) => objective.id === objectiveId);
  return (
    getActiveQuestStage(state, quest)?.objectiveIds.includes(objectiveId) ??
    false
  );
}
