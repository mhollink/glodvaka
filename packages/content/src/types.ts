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

export interface GameContent {
  readonly version: string;
  readonly respawnLocationId: string;

  readonly items: Readonly<Record<string, ItemDefinition>>;
  readonly activities: Readonly<Record<string, ActivityDefinition>>;
  readonly monsters: Readonly<Record<string, MonsterDefinition>>;
  readonly locations: Readonly<Record<string, LocationDefinition>>;
  readonly sites: Readonly<Record<string, ActivitySiteDefinition>>;
  readonly regions: Readonly<Record<string, RegionDefinition>>;
  readonly lootTables: Readonly<Record<string, LootTableDefinition>>;
  readonly routes: Readonly<Record<string, TravelRouteDefinition>>;
  readonly skills: Readonly<Record<string, SkillDefinition>>;
  readonly npcs: Readonly<Record<string, NpcDefinition>>;
  readonly merchants: Readonly<Record<string, MerchantDefinition>>;
  readonly quests: Readonly<Record<string, QuestDefinition>>;
}
