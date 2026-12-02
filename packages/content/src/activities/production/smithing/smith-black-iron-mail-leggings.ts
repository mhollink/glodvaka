import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBlackIronMailLeggings = {
  id: "smith-black-iron-mail-leggings",
  kind: "production",
  name: "Create Black Iron Mail Leggings",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 87,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 56 }],
  inputs: [{ itemId: "black-iron-ingot", quantity: 3 }],
  outputs: [{ itemId: "black-iron-mail-leggings", quantity: 1 }],
} satisfies ProductionActivityDefinition;
