import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftWillowHandle = {
  id: "craft-willow-handle",
  kind: "production",
  name: "Craft Willow Handle",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 34,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 30 }],
  inputs: [{ itemId: "willow-plank", quantity: 1 }],
  outputs: [{ itemId: "willow-handle", quantity: 1 }],
} satisfies ProductionActivityDefinition;
