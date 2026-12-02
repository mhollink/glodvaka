import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelGreatBattleaxe = {
  id: "smith-embersteel-great-battleaxe",
  kind: "production",
  name: "Create Embersteel Great Battleaxe",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 281,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 85 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 5 }],
  outputs: [{ itemId: "embersteel-great-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
