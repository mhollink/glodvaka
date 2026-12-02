import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithIronMailLeggings = {
  id: "smith-iron-mail-leggings",
  kind: "production",
  name: "Create Iron Mail Leggings",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 34,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 21 }],
  inputs: [{ itemId: "iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "iron-mail-leggings", quantity: 1 }],
} satisfies ProductionActivityDefinition;
