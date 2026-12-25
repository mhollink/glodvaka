import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftWillowArrowShafts = {
  id: "craft-willow-arrow-shafts",
  kind: "production",
  name: "Craft Arrow Shafts (Willow)",
  skillId: "woodworking",
  durationMs: 12_000,
  experiencePerAction: 16,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 30 }],
  inputs: [{ itemId: "willow-log", quantity: 1 }],
  outputs: [{ itemId: "arrow-shaft", quantity: 50 }],
} satisfies ProductionActivityDefinition;
