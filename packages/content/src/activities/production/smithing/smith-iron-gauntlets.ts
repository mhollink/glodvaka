import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronGauntlets = {
  id: "smith-iron-gauntlets",
  kind: "production",
  name: "Create Iron Gauntlets",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 35,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 22 }],
  inputs: [{ itemId: "iron-ingot", quantity: 2 }],
  outputs: [{ itemId: "iron-gauntlets", quantity: 1 }],
} satisfies ProductionActivityDefinition;
