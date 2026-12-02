import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronGauntlets = {
  id: "smith-black-iron-gauntlets",
  kind: "production",
  name: "Create Black Iron Gauntlets",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 89,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 57 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 2 }],
  outputs: [{ itemId: "black-iron-gauntlets", quantity: 1 }],
} satisfies ProductionActivityDefinition;
