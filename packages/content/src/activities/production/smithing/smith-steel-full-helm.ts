import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelFullHelm = {
  id: "smith-steel-full-helm",
  kind: "production",
  name: "Create Steel Full Helm",
  skillId: "smithing",
  durationMs: 35_000,
  experiencePerAction: 64,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 39 }],
  inputs: [{ itemId: "steel-ingot", quantity: 3 }],
  outputs: [{ itemId: "steel-full-helm", quantity: 1 }],
} satisfies ProductionActivityDefinition;
