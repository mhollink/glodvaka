import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftElderwoodHandle = {
  id: "craft-elderwood-handle",
  kind: "production",
  name: "Craft Elderwood Handle",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 118,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 75 }],
  inputs: [{ itemId: "elderwood-plank", quantity: 1 }],
  outputs: [{ itemId: "elderwood-handle", quantity: 1 }],
} satisfies ProductionActivityDefinition;
