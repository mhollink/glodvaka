import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftPinePlank = {
  id: "craft-pine-plank",
  kind: "production",
  name: "Make Pine Plank",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 45,
  requiredFacility: ["sawmill"],
  requirements: [{ skillId: "woodworking", level: 40 }],
  inputs: [{ itemId: "pine-log", quantity: 1 }],
  outputs: [{ itemId: "pine-plank", quantity: 1 }],
} satisfies ProductionActivityDefinition;
