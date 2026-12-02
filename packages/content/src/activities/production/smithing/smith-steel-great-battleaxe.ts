import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelGreatBattleaxe = {
  id: "smith-steel-great-battleaxe",
  kind: "production",
  name: "Create Steel Great Battleaxe",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 85,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 40 }],
  inputs: [{ itemId: "steel-ingot", quantity: 5 }],
  outputs: [{ itemId: "steel-great-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
