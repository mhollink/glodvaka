import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftPineArrowShafts = {
  id: "craft-pine-arrow-shafts",
  kind: "production",
  name: "Craft Arrow Shafts (Pine)",
  skillId: "woodworking",
  durationMs: 12_000,
  experiencePerAction: 27,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 40 }],
  inputs: [{ itemId: "pine-log", quantity: 1 }],
  outputs: [{ itemId: "arrow-shaft", quantity: 75 }],
} satisfies ProductionActivityDefinition;
