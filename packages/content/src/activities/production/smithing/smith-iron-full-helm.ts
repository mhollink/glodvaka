import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronFullHelm = {
  id: "smith-iron-full-helm",
  kind: "production",
  name: "Create Iron Full Helm",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 43,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 24 }],
  inputs: [{ itemId: "iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "iron-full-helm", quantity: 1 }],
} satisfies ProductionActivityDefinition;
