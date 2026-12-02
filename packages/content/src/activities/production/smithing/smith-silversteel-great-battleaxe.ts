import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelGreatBattleaxe = {
  id: "smith-silversteel-great-battleaxe",
  kind: "production",
  name: "Create Silversteel Great Battleaxe",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 111,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 50 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 5 }],
  outputs: [{ itemId: "silversteel-great-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
