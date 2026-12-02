import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronBattleaxe = {
  id: "smith-iron-battleaxe",
  kind: "production",
  name: "Create Iron Battleaxe",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 32,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 19 }],
  inputs: [{ itemId: "iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "iron-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
