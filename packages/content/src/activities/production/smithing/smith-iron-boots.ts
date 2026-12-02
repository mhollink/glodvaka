import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronBoots = {
  id: "smith-iron-boots",
  kind: "production",
  name: "Create Iron Boots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 35,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 22 }],
  inputs: [{ itemId: "iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "iron-boots", quantity: 1 }],
} satisfies ProductionActivityDefinition;
