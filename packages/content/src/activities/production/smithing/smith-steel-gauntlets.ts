import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelGauntlets = {
  id: "smith-steel-gauntlets",
  kind: "production",
  name: "Create Steel Gauntlets",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 52,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 37 }],
  inputs: [{ itemId: "steel-ingot", quantity: 2 }],
  outputs: [{ itemId: "steel-gauntlets", quantity: 1 }],
} satisfies ProductionActivityDefinition;
