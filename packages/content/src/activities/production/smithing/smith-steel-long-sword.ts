import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithSteelLongSword = {
  id: "smith-steel-long-sword",
  kind: "production",
  name: "Create Steel Long Sword",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 38,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 32 }],
  inputs: [{ itemId: "steel-ingot", quantity: 3 }],
  outputs: [{ itemId: "steel-long-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
