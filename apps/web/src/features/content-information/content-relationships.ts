import type { GameContent } from "@glodvaka/content";
import type {
  ActivityDefinition,
  GatheringActivityDefinition,
  ItemId,
  MonsterDefinition,
  ProductionActivityDefinition,
  WorldNodeDefinition,
} from "@glodvaka/domain";
import { isActivityAvailableAtNode } from "@glodvaka/engine";
import {
  getLootDropInformation,
  type LootDropInformation,
} from "./loot-discovery";

export interface GatheringSource {
  readonly activity: GatheringActivityDefinition;
  readonly drop: LootDropInformation;
  readonly locations: readonly WorldNodeDefinition[];
}

export interface MonsterSource {
  readonly monster: MonsterDefinition;
  readonly drop: LootDropInformation;
  readonly locations: readonly WorldNodeDefinition[];
}

export interface ProductionSource {
  readonly activity: ProductionActivityDefinition;
  readonly quantity: number;
  readonly locations: readonly WorldNodeDefinition[];
}

export interface ItemRelationships {
  readonly gatheredFrom: readonly GatheringSource[];
  readonly droppedBy: readonly MonsterSource[];
  readonly producedBy: readonly ProductionSource[];
  readonly usedBy: readonly ProductionSource[];
}

/** Use the engine's eligibility rules rather than duplicating content location lists. */
export function getActivityLocations(
  content: GameContent,
  activity: ActivityDefinition,
): readonly WorldNodeDefinition[] {
  return [...Object.values(content.locations), ...Object.values(content.sites)]
    .filter((node) => isActivityAvailableAtNode(content, node.id, activity))
    .sort((left, right) => left.name.localeCompare(right.name));
}

export function getMonsterLocations(
  content: GameContent,
  monsterId: string,
): readonly WorldNodeDefinition[] {
  const locations = new Map<string, WorldNodeDefinition>();
  for (const activity of Object.values(content.activities)) {
    if (activity.kind !== "combat" || activity.monsterId !== monsterId)
      continue;
    for (const location of getActivityLocations(content, activity)) {
      locations.set(location.id, location);
    }
  }
  return [...locations.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** Recomputed from game content: new drops, recipes and sites require no index maintenance. */
export function getItemRelationships(
  content: GameContent,
  itemId: ItemId,
): ItemRelationships {
  const gatheredFrom: GatheringSource[] = [];
  const droppedBy: MonsterSource[] = [];
  const producedBy: ProductionSource[] = [];
  const usedBy: ProductionSource[] = [];

  for (const activity of Object.values(content.activities)) {
    if (activity.kind === "gathering") {
      const drop = getLootDropInformation(activity.rewards, content).find(
        (candidate) => candidate.itemId === itemId,
      );
      if (drop) {
        gatheredFrom.push({
          activity,
          drop,
          locations: getActivityLocations(content, activity),
        });
      }
    } else if (activity.kind === "production") {
      for (const output of activity.outputs) {
        if (output.itemId === itemId) {
          producedBy.push({
            activity,
            quantity: output.quantity,
            locations: getActivityLocations(content, activity),
          });
        }
      }
      for (const input of activity.inputs) {
        if (input.itemId === itemId) {
          usedBy.push({
            activity,
            quantity: input.quantity,
            locations: getActivityLocations(content, activity),
          });
        }
      }
    }
  }

  for (const monster of Object.values(content.monsters)) {
    const drop = getLootDropInformation(monster.loot, content).find(
      (candidate) => candidate.itemId === itemId,
    );
    if (drop) {
      droppedBy.push({
        monster,
        drop,
        locations: getMonsterLocations(content, monster.id),
      });
    }
  }

  return { gatheredFrom, droppedBy, producedBy, usedBy };
}
