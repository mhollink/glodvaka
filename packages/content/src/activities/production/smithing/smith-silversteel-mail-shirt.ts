import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSilversteelMailShirt = {
  id: "smith-silversteel-mail-shirt",
  kind: "production",
  name: "Create Silversteel Mail Shirt",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 75,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 45 }],
  inputs: [{ itemId: "silversteel-ingot", quantity: 4 }],
  outputs: [{ itemId: "silversteel-mail-shirt", quantity: 1 }],
} satisfies ProductionActivityDefinition;
