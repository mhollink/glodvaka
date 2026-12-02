import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelBattleaxe = {
  id: "smith-silversteel-battleaxe",
  kind: "production",
  name: "Create Silversteel Battleaxe",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 63,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 44 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "silversteel-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
