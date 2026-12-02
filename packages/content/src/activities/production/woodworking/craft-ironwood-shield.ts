import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftIronwoodShield = {
  id: "craft-ironwood-shield",
  kind: "production",
  name: "Craft Ironwood Shield",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 124,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 62 }],
  inputs: [{ itemId: "ironwood-plank", quantity: 3 }],
  outputs: [{ itemId: "ironwood-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
