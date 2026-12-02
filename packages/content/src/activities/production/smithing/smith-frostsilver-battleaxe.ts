import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverBattleaxe = {
  id: "smith-frostsilver-battleaxe",
  kind: "production",
  name: "Create Frostsilver Battleaxe",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 107,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 64 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 3 }],
  outputs: [{ itemId: "frostsilver-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
