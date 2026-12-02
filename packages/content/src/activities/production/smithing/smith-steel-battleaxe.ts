import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelBattleaxe = {
  id: "smith-steel-battleaxe",
  kind: "production",
  name: "Create Steel Battleaxe",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 48,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 34 }],
  inputs: [{ itemId: "steel-ingot", quantity: 3 }],
  outputs: [{ itemId: "steel-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
