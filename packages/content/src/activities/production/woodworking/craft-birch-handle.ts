import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftBirchHandle = {
  id: "craft-birch-handle",
  kind: "production",
  name: "Craft Birch Handle",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 15,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 1 }],
  inputs: [{ itemId: "birch-plank", quantity: 1 }],
  outputs: [{ itemId: "birch-handle", quantity: 1 }],
} satisfies ProductionActivityDefinition;
