import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronGreatSword = {
  id: "smith-black-iron-great-sword",
  kind: "production",
  name: "Create Black Iron Great Sword",
  skillId: "smithing",
  durationMs: 40_000,
  experiencePerAction: 122,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 58 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 5 }],
  outputs: [{ itemId: "black-iron-great-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
