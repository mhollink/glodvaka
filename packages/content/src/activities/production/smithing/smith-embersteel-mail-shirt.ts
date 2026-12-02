import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithEmbersteelMailShirt = {
  id: "smith-embersteel-mail-shirt",
  kind: "production",
  name: "Create Embersteel Mail Shirt",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 191,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 80 }],
  inputs: [{ itemId: "embersteel-ingot", quantity: 4 }],
  outputs: [{ itemId: "embersteel-mail-shirt", quantity: 1 }],
} satisfies ProductionActivityDefinition;
