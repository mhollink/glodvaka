import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverMailLeggings = {
  id: "smith-frostsilver-mail-leggings",
  kind: "production",
  name: "Create Frostsilver Mail Leggings",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 113,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 66 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 3 }],
  outputs: [{ itemId: "frostsilver-mail-leggings", quantity: 1 }],
} satisfies ProductionActivityDefinition;
