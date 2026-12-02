import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverMailShirt = {
  id: "smith-frostsilver-mail-shirt",
  kind: "production",
  name: "Create Frostsilver Mail Shirt",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 128,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 65 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 4 }],
  outputs: [{ itemId: "frostsilver-mail-shirt", quantity: 1 }],
} satisfies ProductionActivityDefinition;
