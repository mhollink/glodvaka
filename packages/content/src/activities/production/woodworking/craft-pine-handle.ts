import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftPineHandle = {
  id: "craft-pine-handle",
  kind: "production",
  name: "Craft Pine Handle",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 45,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 40 }],
  inputs: [{ itemId: "pine-plank", quantity: 1 }],
  outputs: [{ itemId: "pine-handle", quantity: 1 }],
} satisfies ProductionActivityDefinition;
