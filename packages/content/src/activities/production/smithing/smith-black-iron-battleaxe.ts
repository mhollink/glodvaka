import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronBattleaxe = {
  id: "smith-black-iron-battleaxe",
  kind: "production",
  name: "Create Black Iron Battleaxe",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 82,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 54 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "black-iron-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
