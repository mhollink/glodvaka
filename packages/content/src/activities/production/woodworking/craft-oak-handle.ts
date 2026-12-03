import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftOakHandle = {
  id: "craft-oak-handle",
  kind: "production",
  name: "Craft Oak Handle",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 17,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 5 }],
  inputs: [{ itemId: "oak-plank", quantity: 1 }],
  outputs: [{ itemId: "oak-handle", quantity: 1 }],
} satisfies ProductionActivityDefinition;
