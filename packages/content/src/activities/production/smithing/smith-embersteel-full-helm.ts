import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelFullHelm = {
  id: "smith-embersteel-full-helm",
  kind: "production",
  name: "Create Embersteel Full Helm",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 213,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 84 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "embersteel-full-helm", quantity: 1 }],
} satisfies ProductionActivityDefinition;
