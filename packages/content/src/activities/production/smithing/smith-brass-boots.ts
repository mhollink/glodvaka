import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassBoots = {
  id: "smith-brass-boots",
  kind: "production",
  name: "Create Brass Boots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 24,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 8 }],
  inputs: [{ itemId: "brass-ingot", quantity: 3 }],
  outputs: [{ itemId: "brass-boots", quantity: 1 }],
} satisfies ProductionActivityDefinition;
