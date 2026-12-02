import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronBoots = {
  id: "smith-black-iron-boots",
  kind: "production",
  name: "Create Black Iron Boots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 89,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 57 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "black-iron-boots", quantity: 1 }],
} satisfies ProductionActivityDefinition;
