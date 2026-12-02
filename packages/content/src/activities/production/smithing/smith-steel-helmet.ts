import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelHelmet = {
  id: "smith-steel-helmet",
  kind: "production",
  name: "Create Steel Open Helm",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 39,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 33 }],
  inputs: [{ itemId: "steel-ingot", quantity: 2 }],
  outputs: [{ itemId: "steel-helmet", quantity: 1 }],
} satisfies ProductionActivityDefinition;
