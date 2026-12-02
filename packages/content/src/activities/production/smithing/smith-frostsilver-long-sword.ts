import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithFrostsilverLongSword = {
  id: "smith-frostsilver-long-sword",
  kind: "production",
  name: "Create Frostsilver Long Sword",
  skillId: "smithing",
  durationMs: 25_000,
  experiencePerAction: 85,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 62 }],
  inputs: [{ itemId: "frostsilver-ingot", quantity: 3 }],
  outputs: [{ itemId: "frostsilver-long-sword", quantity: 1 }],
} satisfies ProductionActivityDefinition;
