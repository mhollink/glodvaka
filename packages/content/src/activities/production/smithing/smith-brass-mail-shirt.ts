import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassMailShirt = {
  id: "smith-brass-mail-shirt",
  kind: "production",
  name: "Create Brass Mail Shirt",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 27,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 6 }],
  inputs: [{ itemId: "brass-ingot", quantity: 4 }],
  outputs: [{ itemId: "brass-mail-shirt", quantity: 1 }],
} satisfies ProductionActivityDefinition;
