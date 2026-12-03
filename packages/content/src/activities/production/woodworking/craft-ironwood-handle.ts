import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftIronwoodHandle = {
  id: "craft-ironwood-handle",
  kind: "production",
  name: "Craft Ironwood Handle",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 78,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 60 }],
  inputs: [{ itemId: "ironwood-plank", quantity: 1 }],
  outputs: [{ itemId: "ironwood-handle", quantity: 1 }],
} satisfies ProductionActivityDefinition;
