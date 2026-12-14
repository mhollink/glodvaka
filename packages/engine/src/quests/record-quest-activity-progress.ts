import type { GameContent } from "@glodvaka/content";
import type {
  ActivityDefinition,
  GameSave,
  QuestObjectiveDefinition,
} from "@glodvaka/domain";

import { getActiveQuestStage } from "./quest-stages";

interface QuestActivityProgress {
  readonly activityId: string;
  readonly activityKind: ActivityDefinition["kind"];
  readonly nodeId: string;
  readonly itemsGained: Readonly<Record<string, number>>;
  readonly completedActions: number;
}

/** Called once per completed activity action, with actual stored results. */
export function recordQuestActivityProgress(
  state: GameSave,
  content: GameContent,
  activity: QuestActivityProgress,
): GameSave {
  let quests = state.quests;
  for (const [questId, progress] of Object.entries(state.quests)) {
    if (progress?.status !== "active") continue;
    const quest = Object.hasOwn(content.quests, questId)
      ? content.quests[questId]
      : undefined;
    if (!quest) continue;
    const activeStage = quest.stages
      ? getActiveQuestStage(state, quest)
      : undefined;
    if (quest.stages && !activeStage) continue;
    let objectiveProgress = progress.objectiveProgress;
    for (const objective of quest.objectives) {
      if (activeStage && !activeStage.objectiveIds.includes(objective.id))
        continue;
      if (
        objective.kind === "deliver-items" ||
        objective.kind === "speak-to-npc"
      )
        continue;
      const gained = getObjectiveIncrement(objective, activity, content);
      if (gained <= 0) continue;
      const previous = Object.hasOwn(objectiveProgress, objective.id)
        ? (objectiveProgress[objective.id] ?? 0)
        : 0;
      if (previous >= objective.quantity) continue;
      const updated =
        previous + Math.min(gained, objective.quantity - previous);
      objectiveProgress = { ...objectiveProgress, [objective.id]: updated };
    }
    if (objectiveProgress !== progress.objectiveProgress) {
      quests = { ...quests, [questId]: { ...progress, objectiveProgress } };
    }
  }
  return quests === state.quests ? state : { ...state, quests };
}

function getObjectiveIncrement(
  objective: QuestObjectiveDefinition,
  activity: QuestActivityProgress,
  content: GameContent,
): number {
  switch (objective.kind) {
    case "deliver-items":
    case "speak-to-npc":
      return 0;

    case "kill-monsters": {
      const definition = content.activities[activity.activityId];

      return activity.activityKind === "combat" &&
        definition?.kind === "combat" &&
        definition.monsterId === objective.monsterId
        ? activity.completedActions
        : 0;
    }

    case "gather-items":
    case "produce-items": {
      const expectedKind =
        objective.kind === "gather-items" ? "gathering" : "production";

      if (
        activity.activityKind !== expectedKind ||
        objective.activityId !== activity.activityId ||
        (objective.nodeId !== undefined && objective.nodeId !== activity.nodeId)
      ) {
        return 0;
      }

      return Object.hasOwn(activity.itemsGained, objective.itemId)
        ? (activity.itemsGained[objective.itemId] ?? 0)
        : 0;
    }
  }
}
