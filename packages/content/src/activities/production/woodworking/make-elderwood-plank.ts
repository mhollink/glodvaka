import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftElderwoodPlank = {
  id: "craft-elderwood-plank",
  kind: "production",
  name: "Make Elderwood Plank",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 118,
  requiredFacility: ["sawmill"],
  requirements: [{ skillId: "woodworking", level: 75 }],
  inputs: [{ itemId: "elderwood-log", quantity: 1 }],
  outputs: [{ itemId: "elderwood-plank", quantity: 1 }],
} satisfies ProductionActivityDefinition;
