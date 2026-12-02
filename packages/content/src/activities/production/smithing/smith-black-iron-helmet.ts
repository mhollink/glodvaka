import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronHelmet = {
  id: "smith-black-iron-helmet",
  kind: "production",
  name: "Create Black Iron Open Helm",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 67,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 53 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 2 }],
  outputs: [{ itemId: "black-iron-helmet", quantity: 1 }],
} satisfies ProductionActivityDefinition;
