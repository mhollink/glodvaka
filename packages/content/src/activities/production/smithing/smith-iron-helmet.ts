import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronHelmet = {
  id: "smith-iron-helmet",
  kind: "production",
  name: "Create Iron Open Helm",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 26,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 18 }],
  inputs: [{ itemId: "iron-ingot", quantity: 2 }],
  outputs: [{ itemId: "iron-helmet", quantity: 1 }],
} satisfies ProductionActivityDefinition;
