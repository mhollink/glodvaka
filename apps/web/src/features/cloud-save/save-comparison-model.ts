import { type GameContent, gameContent } from "@glodvaka/content";
import type { GameSave, QuestDefinition, QuestStatus } from "@glodvaka/domain";
import {
  getQuestStageProgress,
  getQuestStatus,
  isQuestReady,
  type QuestStageProgress,
} from "@glodvaka/engine";
import { reconcileGameSave } from "@/game/persistence/save-reconciliation";
import { isGameSave } from "@/game/persistence/save-validation";

export function getSavePreview(
  save: unknown,
  content: GameContent = gameContent,
): GameSave | undefined {
  const game = reconcileGameSave(save, content);
  return isGameSave(game, content) ? game : undefined;
}

interface ObjectiveComparison {
  readonly id: string;
  readonly description: string;
  readonly local: string;
  readonly cloud: string;
}

export interface QuestComparison {
  readonly quest: QuestDefinition;
  readonly local: string;
  readonly cloud: string;
  readonly objectives: readonly ObjectiveComparison[];
}

interface QuestSnapshot {
  readonly status: QuestStatus;
  readonly label: string;
  readonly objectives: readonly QuestStageProgress["objectives"][number][];
}

function snapshot(
  game: GameSave,
  quest: QuestDefinition,
  content: GameContent,
): QuestSnapshot {
  const status = getQuestStatus(game, quest.id);
  if (status !== "active") {
    return {
      status,
      label: status === "completed" ? "Completed" : "Not started",
      objectives: [],
    };
  }

  const stages = getQuestStageProgress(game, quest);
  const index = stages.findIndex((stage) => !stage.completed);
  const current = stages[index];
  // Do not surface future milestone objectives merely because the inventories differ.
  const objectives = (
    quest.stages && index >= 0 ? stages.slice(0, index + 1) : stages
  ).flatMap((stage) => stage.objectives);
  const completed = objectives.filter(
    (objective) => objective.completed,
  ).length;
  return {
    status,
    label: isQuestReady(game, quest.id, content)
      ? "Ready to turn in"
      : quest.stages && current
        ? `Milestone ${index + 1} of ${stages.length}: ${current.title}`
        : `Active · ${completed}/${objectives.length} objectives completed`,
    objectives,
  };
}

function objectiveLabel(
  objective: QuestStageProgress["objectives"][number],
  quest: QuestDefinition,
  content: GameContent,
): string {
  if (objective.completed) return "Completed";
  if (objective.counter) {
    return `${objective.counter.current}/${objective.counter.target}`;
  }
  const definition = quest.objectives.find(({ id }) => id === objective.id);
  if (definition?.kind === "deliver-items") {
    const items = objective.items.map(
      ({ itemId, current, target }) =>
        `${current}/${target} ${content.items[itemId]?.name ?? itemId}`,
    );
    return `Pending delivery · On hand: ${items.join(", ")}`;
  }
  const item = objective.items[0];
  return item ? `${item.current}/${item.target}` : "Not completed";
}

/** Compare the same content definitions, ignoring historical quests and timestamps. */
export function getQuestProgressDifferences(
  local: GameSave,
  cloud: GameSave,
  content: GameContent = gameContent,
): readonly QuestComparison[] {
  return Object.values(content.quests).flatMap((quest) => {
    const left = snapshot(local, quest, content);
    const right = snapshot(cloud, quest, content);
    const objectives: ObjectiveComparison[] = [];

    // Status changes are already meaningful. Compare objective details when both
    // saves have accepted the quest, including differences within a milestone.
    if (left.status === "active" && right.status === "active") {
      const byId = new Map(
        right.objectives.map((objective) => [objective.id, objective]),
      );
      for (const objective of left.objectives) {
        const other = byId.get(objective.id);
        if (!other) continue;
        const localLabel = objectiveLabel(objective, quest, content);
        const cloudLabel = objectiveLabel(other, quest, content);
        if (localLabel !== cloudLabel) {
          objectives.push({
            id: objective.id,
            description: objective.description,
            local: localLabel,
            cloud: cloudLabel,
          });
        }
      }
    }

    return left.label !== right.label || objectives.length > 0
      ? [{ quest, local: left.label, cloud: right.label, objectives }]
      : [];
  });
}
