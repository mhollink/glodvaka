import type {
  ActivityDefinition,
  ActivitySiteDefinition,
  ItemDefinition,
  LocationDefinition,
  LootTableDefinition,
  MerchantDefinition,
  MonsterDefinition,
  NpcDefinition,
  QuestDefinition,
  RegionDefinition,
  SkillDefinition,
  TravelRouteDefinition,
} from "@glodvaka/domain";
import { activities } from "./activities";
import { lootTables } from "./common/loot";
import { items } from "./items";
import { merchants } from "./merchants";
import { monsters } from "./monsters";
import { npcs } from "./npcs";
import { quests } from "./quests";
import { skills } from "./skills";
import type { GameContent } from "./types";
import { locations, regions, routes, sites } from "./world";

export const gameContent = buildGameContent({
  version: "0.9.0",
  respawnLocationId: "eldenvik",
  items,
  lootTables,
  monsters,
  regions,
  locations,
  activities,
  sites,
  routes,
  skills,
  npcs,
  merchants,
  quests,
});

function indexById<T extends { readonly id: string }>(
  definitions: readonly T[],
): Readonly<Record<string, T>> {
  const result: Record<string, T> = Object.create(null);

  for (const definition of definitions) {
    if (Object.hasOwn(result, definition.id)) {
      throw new Error(`Duplicate content ID: ${definition.id}`);
    }

    result[definition.id] = definition;
  }

  return result;
}

interface GameContentSources {
  readonly version: string;
  readonly respawnLocationId: string;
  readonly items: readonly ItemDefinition[];
  readonly lootTables: readonly LootTableDefinition[];
  readonly monsters: readonly MonsterDefinition[];
  readonly activities: readonly ActivityDefinition[];
  readonly regions: readonly RegionDefinition[];
  readonly locations: readonly LocationDefinition[];
  readonly sites: readonly ActivitySiteDefinition[];
  readonly routes: readonly TravelRouteDefinition[];
  readonly skills: readonly SkillDefinition[];
  readonly npcs: readonly NpcDefinition[];
  readonly merchants: readonly MerchantDefinition[];
  readonly quests: readonly QuestDefinition[];
}

function buildGameContent(sources: GameContentSources): GameContent {
  return {
    version: sources.version,
    respawnLocationId: sources.respawnLocationId,
    items: indexById(sources.items),
    lootTables: indexById(sources.lootTables),
    monsters: indexById(sources.monsters),
    regions: indexById(sources.regions),
    locations: indexById(sources.locations),
    activities: indexById(sources.activities),
    sites: indexById(sources.sites),
    routes: indexById(sources.routes),
    skills: indexById(sources.skills),
    npcs: indexById(sources.npcs),
    merchants: indexById(sources.merchants),
    quests: indexById(sources.quests),
  };
}
