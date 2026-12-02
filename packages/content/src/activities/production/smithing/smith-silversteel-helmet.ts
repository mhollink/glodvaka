import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelHelmet = {
  id: "smith-silversteel-helmet",
  kind: "production",
  name: "Create Silversteel Open Helm",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 51,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 43 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 2 }],
  outputs: [{ itemId: "silversteel-helmet", quantity: 1 }],
} satisfies ProductionActivityDefinition;
