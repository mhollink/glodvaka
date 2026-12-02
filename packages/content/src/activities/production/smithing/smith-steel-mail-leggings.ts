import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelMailLeggings = {
  id: "smith-steel-mail-leggings",
  kind: "production",
  name: "Create Steel Mail Leggings",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 51,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 36 }],
  inputs: [{ itemId: "steel-ingot", quantity: 3 }],
  outputs: [{ itemId: "steel-mail-leggings", quantity: 1 }],
} satisfies ProductionActivityDefinition;
