import type { GameContent } from "@runemark/content";
import type {
  ActivityDefinition,
  SkillDefinition,
  SkillId,
  WorldNodeDefinition,
} from "@runemark/domain";
import { isActivityAvailableAtNode } from "@runemark/engine";

export interface ActivityCatalogEntry {
  readonly activity: ActivityDefinition;
  readonly nodes: readonly WorldNodeDefinition[];
}

export function createActivityCatalog(
  content: GameContent,
  regionId: string,
): readonly ActivityCatalogEntry[] {
  const nodes = [
    ...Object.values(content.locations),
    ...Object.values(content.sites),
  ].filter((node) => node.regionId === regionId);

  return Object.values(content.activities).map((activity) => ({
    activity,
    nodes: nodes
      .filter((node) => isActivityAvailableAtNode(content, node.id, activity))
      .sort((first, second) => first.name.localeCompare(second.name)),
  }));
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
    .sort(
      (first, second) =>
        getActivityRequiredLevel(first.activity, skill.id) -
          getActivityRequiredLevel(second.activity, skill.id) ||
        first.activity.name.localeCompare(second.activity.name),
    );
}

export function getActivitiesAtNode(
  catalog: readonly ActivityCatalogEntry[],
  nodeId: string,
): readonly ActivityCatalogEntry[] {
  return catalog
    .flatMap(({ activity, nodes }) => {
      const node = nodes.find((candidate) => candidate.id === nodeId);

      return node ? [{ activity, nodes: [node] }] : [];
    })
    .sort((first, second) =>
      first.activity.name.localeCompare(second.activity.name),
    );
}
