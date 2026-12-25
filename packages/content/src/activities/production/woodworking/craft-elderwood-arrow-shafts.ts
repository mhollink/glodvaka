import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftElderwoodArrowShafts = {
  id: "craft-elderwood-arrow-shafts",
  kind: "production",
  name: "Craft Arrow Shafts (Elderwood)",
  skillId: "woodworking",
  durationMs: 12_000,
  experiencePerAction: 70,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 75 }],
  inputs: [{ itemId: "elderwood-log", quantity: 1 }],
  outputs: [{ itemId: "arrow-shaft", quantity: 200 }],
} satisfies ProductionActivityDefinition;
