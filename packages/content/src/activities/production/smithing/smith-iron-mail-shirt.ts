import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronMailShirt = {
  id: "smith-iron-mail-shirt",
  kind: "production",
  name: "Create Iron Mail Shirt",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 39,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 20 }],
  inputs: [{ itemId: "iron-ingot", quantity: 4 }],
  outputs: [{ itemId: "iron-mail-shirt", quantity: 1 }],
} satisfies ProductionActivityDefinition;
