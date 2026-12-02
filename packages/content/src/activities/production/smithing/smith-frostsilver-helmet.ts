import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverHelmet = {
  id: "smith-frostsilver-helmet",
  kind: "production",
  name: "Create Frostsilver Open Helm",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 87,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 63 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 2 }],
  outputs: [{ itemId: "frostsilver-helmet", quantity: 1 }],
} satisfies ProductionActivityDefinition;
