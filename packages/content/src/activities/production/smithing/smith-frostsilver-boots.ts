import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverBoots = {
  id: "smith-frostsilver-boots",
  kind: "production",
  name: "Create Frostsilver Boots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 116,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 67 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 3 }],
  outputs: [{ itemId: "frostsilver-boots", quantity: 1 }],
} satisfies ProductionActivityDefinition;
