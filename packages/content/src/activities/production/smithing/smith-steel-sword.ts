import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelSword = {
  id: "smith-steel-sword",
  kind: "production",
  name: "Create Steel Short Sword",
  skillId: "smithing",
  durationMs: 20_000,
  experiencePerAction: 30,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 31 }],
  inputs: [{ itemId: "steel-ingot", quantity: 2 }],
  outputs: [{ itemId: "steel-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
