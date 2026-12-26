import {
  getCombatLevel,
  type MonsterDefinition,
  type QuestDefinition,
} from "@glodvaka/domain";

interface PendingQuest {
  readonly quest: QuestDefinition;
  readonly prerequisites: Set<string>;
  level: number;
}

/**
 * Topological sort with a difficulty-based priority among available quests.
 * A quest inherits the highest difficulty of its prerequisites.
 */
export function sortQuests(
  quests: readonly QuestDefinition[],
  monsters: readonly MonsterDefinition[],
): readonly QuestDefinition[] {
  const questIds = new Set(quests.map(({ id }) => id));
  if (questIds.size !== quests.length) {
    throw new Error("Cannot sort quests with duplicate IDs");
  }

  const monsterLevels = new Map(
    monsters.map(({ id, combat }) => [id, getCombatLevel(combat)]),
  );

  const pending: PendingQuest[] = quests.map((quest) => {
    const prerequisites = new Set<string>();
    let level = 0;

    for (const requirement of quest.requirements ?? []) {
      if (requirement.kind === "skill-level") {
        level = Math.max(level, requirement.level);
      } else if (
        (requirement.kind === "quest-status" &&
          requirement.status !== "not-started") ||
        requirement.kind === "quest-ready" ||
        requirement.kind === "quest-stage" ||
        requirement.kind === "quest-objective-ready"
      ) {
        if (!questIds.has(requirement.questId)) {
          throw new Error(
            `Quest ${quest.id} requires unknown quest ${requirement.questId}`,
          );
        }
        prerequisites.add(requirement.questId);
      }
    }

    for (const objective of quest.objectives) {
      if (objective.kind !== "kill-monsters") continue;

      const monsterLevel = monsterLevels.get(objective.monsterId);
      if (monsterLevel === undefined) {
        throw new Error(
          `Quest ${quest.id} requires unknown monster ${objective.monsterId}`,
        );
      }
      level = Math.max(level, monsterLevel);
    }

    return { quest, prerequisites, level };
  });

  const sorted: QuestDefinition[] = [];
  while (pending.length > 0) {
    pending.sort(
      (a, b) =>
        a.level - b.level ||
        a.quest.name.localeCompare(b.quest.name, "en") ||
        a.quest.id.localeCompare(b.quest.id, "en"),
    );

    const next = pending.find(({ prerequisites }) => prerequisites.size === 0);
    if (!next) {
      throw new Error(
        `Circular quest prerequisites: ${pending.map(({ quest }) => quest.id).join(", ")}`,
      );
    }

    pending.splice(pending.indexOf(next), 1);
    sorted.push(next.quest);

    for (const entry of pending) {
      if (entry.prerequisites.delete(next.quest.id)) {
        entry.level = Math.max(entry.level, next.level);
      }
    }
  }

  return sorted;
}
