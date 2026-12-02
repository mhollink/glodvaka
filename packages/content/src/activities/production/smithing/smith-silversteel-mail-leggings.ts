import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelMailLeggings = {
  id: "smith-silversteel-mail-leggings",
  kind: "production",
  name: "Create Silversteel Mail Leggings",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 66,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 46 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 3 }],
  outputs: [{ itemId: "silversteel-mail-leggings", quantity: 1 }],
} satisfies ProductionActivityDefinition;
