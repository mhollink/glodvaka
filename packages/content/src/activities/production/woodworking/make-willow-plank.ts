import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftWillowPlank = {
  id: "craft-willow-plank",
  kind: "production",
  name: "Make Willow Plank",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 34,
  requiredFacility: ["sawmill"],
  requirements: [{ skillId: "woodworking", level: 30 }],
  inputs: [{ itemId: "willow-log", quantity: 1 }],
  outputs: [{ itemId: "willow-plank", quantity: 1 }],
} satisfies ProductionActivityDefinition;
