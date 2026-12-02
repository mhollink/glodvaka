import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronMailShirt = {
  id: "smith-black-iron-mail-shirt",
  kind: "production",
  name: "Create Black Iron Mail Shirt",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 98,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 55 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 4 }],
  outputs: [{ itemId: "black-iron-mail-shirt", quantity: 1 }],
} satisfies ProductionActivityDefinition;
