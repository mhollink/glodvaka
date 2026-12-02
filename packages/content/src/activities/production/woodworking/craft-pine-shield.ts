import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftPineShield = {
  id: "craft-pine-shield",
  kind: "production",
  name: "Craft Pine Shield",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 71,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 42 }],
  inputs: [{ itemId: "pine-plank", quantity: 3 }],
  outputs: [{ itemId: "pine-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
