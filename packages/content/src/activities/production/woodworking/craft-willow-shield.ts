import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftWillowShield = {
  id: "craft-willow-shield",
  kind: "production",
  name: "Craft Willow Shield",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 54,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 32 }],
  inputs: [{ itemId: "willow-plank", quantity: 3 }],
  outputs: [{ itemId: "willow-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
