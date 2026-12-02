import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronGreatSword = {
  id: "smith-iron-great-sword",
  kind: "production",
  name: "Create Iron Great Sword",
  skillId: "smithing",
  durationMs: 40_000,
  experiencePerAction: 48,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 23 }],
  inputs: [{ itemId: "iron-ingot", quantity: 5 }],
  outputs: [{ itemId: "iron-great-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
