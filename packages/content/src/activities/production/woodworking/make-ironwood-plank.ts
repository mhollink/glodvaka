import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftIronwoodPlank = {
  id: "craft-ironwood-plank",
  kind: "production",
  name: "Make Ironwood Plank",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 78,
  requiredFacility: ["sawmill"],
  requirements: [{ skillId: "woodworking", level: 60 }],
  inputs: [{ itemId: "ironwood-log", quantity: 1 }],
  outputs: [{ itemId: "ironwood-plank", quantity: 1 }],
} satisfies ProductionActivityDefinition;
