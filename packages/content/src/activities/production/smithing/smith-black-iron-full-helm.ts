import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronFullHelm = {
  id: "smith-black-iron-full-helm",
  kind: "production",
  name: "Create Black Iron Full Helm",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 109,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 59 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "black-iron-full-helm", quantity: 1 }],
} satisfies ProductionActivityDefinition;
