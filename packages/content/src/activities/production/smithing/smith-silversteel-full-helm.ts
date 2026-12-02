import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelFullHelm = {
  id: "smith-silversteel-full-helm",
  kind: "production",
  name: "Create Silversteel Full Helm",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 84,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 49 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "silversteel-full-helm", quantity: 1 }],
} satisfies ProductionActivityDefinition;
