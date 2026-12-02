import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelMailShirt = {
  id: "smith-steel-mail-shirt",
  kind: "production",
  name: "Create Steel Mail Shirt",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 58,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 35 }],
  inputs: [{ itemId: "steel-ingot", quantity: 4 }],
  outputs: [{ itemId: "steel-mail-shirt", quantity: 1 }],
} satisfies ProductionActivityDefinition;
