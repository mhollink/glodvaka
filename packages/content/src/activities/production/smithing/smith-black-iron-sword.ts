import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronSword = {
  id: "smith-black-iron-sword",
  kind: "production",
  name: "Create Black Iron Short Sword",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 51,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 51 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 2 }],
  outputs: [{ itemId: "black-iron-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
