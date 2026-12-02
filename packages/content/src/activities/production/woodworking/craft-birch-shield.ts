import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftBirchShield = {
  id: "craft-birch-shield",
  kind: "production",
  name: "Craft Birch Shield",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 26,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 5 }],
  inputs: [{ itemId: "birch-plank", quantity: 3 }],
  outputs: [{ itemId: "birch-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
