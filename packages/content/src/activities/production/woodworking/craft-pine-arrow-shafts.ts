import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftPineArrowShafts = {
  id: "craft-pine-arrow-shafts",
  kind: "production",
  name: "Craft Arrow Shafts",
  skillId: "woodworking",
  durationMs: 12_000,
  experiencePerAction: 44,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 40 }],
  inputs: [{ itemId: "willow-log", quantity: 1 }],
  outputs: [{ itemId: "arrow-shaft", quantity: 75 }],
} satisfies ProductionActivityDefinition;
