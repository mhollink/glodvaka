import type { GameContent } from "@glodvaka/content";
import {
  type ActivityDefinition,
  type BankStorage,
  countBankItem,
  countInventoryItem,
  getCombatLevel,
  getUnmetSkillRequirements,
  type Inventory,
  type SkillDefinition,
  type SkillId,
  type SkillProgress,
  type WorldNodeDefinition,
} from "@glodvaka/domain";
import {
  findShortestRoute,
  isActivityAvailableAtNode,
  routeDuration,
} from "@glodvaka/engine";

export interface ActivityCatalogEntry {
  readonly activity: ActivityDefinition;
  readonly nodes: readonly WorldNodeDefinition[];
  readonly combatLevel?: number;
}

export function createActivityCatalog(
  content: GameContent,
): readonly ActivityCatalogEntry[] {
  const nodes = [
    ...Object.values(content.locations),
    ...Object.values(content.sites),
  ];

  return Object.values(content.activities).map((activity) => {
    const combatLevel = getActivityCombatLevel(activity, content);

    return {
      activity,
      nodes: nodes
        .filter((node) => isActivityAvailableAtNode(content, node.id, activity))
        .sort((first, second) => first.name.localeCompare(second.name)),
      ...(combatLevel !== undefined ? { combatLevel } : {}),
    };
  });
}

export function getVisibleActivities(
  entries: readonly ActivityCatalogEntry[],
  skills: SkillProgress,
): readonly ActivityCatalogEntry[] {
  return entries.filter(
    ({ activity, nodes }) =>
      nodes.length > 0 &&
      (activity.kind === "combat" ||
        getUnmetSkillRequirements(skills, activity.requirements).length === 0),
  );
}

export function getActivitiesWithMaterials(
  entries: readonly ActivityCatalogEntry[],
  backpack: Inventory | undefined,
  bank: BankStorage | undefined,
  activeActivityId?: string,
): readonly ActivityCatalogEntry[] {
  return entries.filter(({ activity }) => {
    if (activity.kind !== "production" || activity.id === activeActivityId) {
      return true;
    }

    const required = new Map<string, number>();
    for (const { itemId, quantity } of activity.inputs) {
      required.set(itemId, (required.get(itemId) ?? 0) + quantity);
    }

    return Array.from(required).every(([itemId, quantity]) => {
      const carried = backpack ? countInventoryItem(backpack, itemId) : 0;
      const stored = bank ? countBankItem(bank, itemId) : 0;
      return carried + stored >= quantity;
    });
  });
}

export function getDefaultActivityNodeId(
  content: GameContent,
  nodes: readonly WorldNodeDefinition[],
  currentNodeId: string | undefined,
): string {
  if (!currentNodeId) return nodes[0]?.id ?? "";

  let closestId = "";
  let shortestDuration = Infinity;

  for (const node of nodes) {
    const route = findShortestRoute(content, currentNodeId, node.id);
    if (route === null) continue;

    const duration = routeDuration(route);
    if (duration < shortestDuration) {
      closestId = node.id;
      shortestDuration = duration;
    }
  }

  return closestId || nodes[0]?.id || "";
}

export function getActivityRequiredLevel(
  activity: ActivityDefinition,
  skillId: SkillId,
): number {
  return Math.max(
    1,
    ...(activity.requirements ?? [])
      .filter((requirement) => requirement.skillId === skillId)
      .map((requirement) => requirement.level),
  );
}

export function getActivitiesForSkill(
  catalog: readonly ActivityCatalogEntry[],
  skill: SkillDefinition,
): readonly ActivityCatalogEntry[] {
  return catalog
    .filter(({ activity }) =>
      skill.category === "combat"
        ? activity.kind === "combat"
        : activity.kind !== "combat" && activity.skillId === skill.id,
    )
    .sort((first, second) => {
      if (skill.category === "combat") {
        return compareCombatActivities(first, second);
      }

      return (
        getActivityRequiredLevel(first.activity, skill.id) -
          getActivityRequiredLevel(second.activity, skill.id) ||
        first.activity.name.localeCompare(second.activity.name)
      );
    });
}

function compareCombatActivities(
  first: ActivityCatalogEntry,
  second: ActivityCatalogEntry,
): number {
  return (
    (first.combatLevel ?? Infinity) - (second.combatLevel ?? Infinity) ||
    first.activity.name.localeCompare(second.activity.name)
  );
}

export function getActivitiesAtNode(
  catalog: readonly ActivityCatalogEntry[],
  nodeId: string,
): readonly ActivityCatalogEntry[] {
  return catalog
    .flatMap((entry) => {
      const node = entry.nodes.find((candidate) => candidate.id === nodeId);

      return node ? [{ ...entry, nodes: [node] }] : [];
    })
    .sort((first, second) =>
      first.activity.name.localeCompare(second.activity.name),
    );
}

function getActivityCombatLevel(
  activity: ActivityDefinition,
  content: GameContent,
): number | undefined {
  if (activity.kind !== "combat") return undefined;

  const monster = content.monsters[activity.monsterId];

  return monster ? getCombatLevel(monster.combat) : undefined;
}
