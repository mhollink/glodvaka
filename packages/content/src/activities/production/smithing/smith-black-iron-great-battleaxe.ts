import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronGreatBattleaxe = {
  id: "smith-black-iron-great-battleaxe",
  kind: "production",
  name: "Create Black Iron Great Battleaxe",
  skillId: "smithing",
  durationMs: 45_000,
  experiencePerAction: 144,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 60 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 5 }],
  outputs: [{ itemId: "black-iron-great-battleaxe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
