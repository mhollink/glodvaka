import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverFullHelm = {
  id: "smith-frostsilver-full-helm",
  kind: "production",
  name: "Create Frostsilver Full Helm",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 143,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 69 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 3 }],
  outputs: [{ itemId: "frostsilver-full-helm", quantity: 1 }],
} satisfies ProductionActivityDefinition;
