import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftIronwoodArrowShafts = {
  id: "craft-ironwood-arrow-shafts",
  kind: "production",
  name: "Craft Arrow Shafts (Ironwood)",
  skillId: "woodworking",
  durationMs: 12_000,
  experiencePerAction: 46,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 60 }],
  inputs: [{ itemId: "ironwood-log", quantity: 1 }],
  outputs: [{ itemId: "arrow-shaft", quantity: 150 }],
} satisfies ProductionActivityDefinition;
