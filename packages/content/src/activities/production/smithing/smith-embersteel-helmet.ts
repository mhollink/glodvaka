import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelHelmet = {
  id: "smith-embersteel-helmet",
  kind: "production",
  name: "Create Embersteel Open Helm",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 130,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 78 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 2 }],
  outputs: [{ itemId: "embersteel-helmet", quantity: 1 }],
} satisfies ProductionActivityDefinition;
