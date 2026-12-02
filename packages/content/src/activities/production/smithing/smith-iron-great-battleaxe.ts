import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronGreatBattleaxe = {
  id: "smith-iron-great-battleaxe",
  kind: "production",
  name: "Create Iron Great Battleaxe",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 57,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 25 }],
  inputs: [{ itemId: "iron-ingot", quantity: 5 }],
  outputs: [{ itemId: "iron-great-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
