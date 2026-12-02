import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassGauntlets = {
  id: "smith-brass-gauntlets",
  kind: "production",
  name: "Create Brass Gauntlets",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 24,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 8 }],
  inputs: [{ itemId: "brass-ingot", quantity: 2 }],
  outputs: [{ itemId: "brass-gauntlets", quantity: 1 }],
} satisfies ProductionActivityDefinition;
