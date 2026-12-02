import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverGreatBattleaxe = {
  id: "smith-frostsilver-great-battleaxe",
  kind: "production",
  name: "Create Frostsilver Great Battleaxe",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 189,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 70 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 5 }],
  outputs: [{ itemId: "frostsilver-great-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
