import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelBoots = {
  id: "smith-steel-boots",
  kind: "production",
  name: "Create Steel Boots",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 52,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 37 }],
  inputs: [{ itemId: "steel-ingot", quantity: 3 }],
  outputs: [{ itemId: "steel-boots", quantity: 1 }],
} satisfies ProductionActivityDefinition;
