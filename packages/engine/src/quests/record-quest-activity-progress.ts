import type { GameContent } from "@glodvaka/content";
import type { ActivityDefinition, GameSave } from "@glodvaka/domain";

interface QuestActivityProgress {
  readonly activityId: string;
  readonly activityKind: ActivityDefinition["kind"];
  readonly nodeId: string;
  readonly itemsGained: Readonly<Record<string, number>>;
}

/** Called once per activity simulation, with actual successfully stored output. */
export function recordQuestActivityProgress(
  state: GameSave,
  content: GameContent,
  activity: QuestActivityProgress,
): GameSave {
  if (activity.activityKind === "combat") return state;
  let quests = state.quests;
  for (const [questId, progress] of Object.entries(state.quests)) {
    if (progress?.status !== "active") continue;
    const quest = Object.hasOwn(content.quests, questId)
      ? content.quests[questId]
      : undefined;
    if (!quest) continue;
    let objectiveProgress = progress.objectiveProgress;
    for (const objective of quest.objectives) {
      if (objective.kind === "deliver-items") continue;
      if (
        objective.kind === "gather-items"
          ? activity.activityKind !== "gathering"
          : activity.activityKind !== "production"
      )
        continue;
      if (
        objective.activityId !== activity.activityId ||
        (objective.nodeId !== undefined && objective.nodeId !== activity.nodeId)
      )
        continue;
      const gained = Object.hasOwn(activity.itemsGained, objective.itemId)
        ? (activity.itemsGained[objective.itemId] ?? 0)
        : 0;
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
