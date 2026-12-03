import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftYewHandle = {
  id: "craft-yew-handle",
  kind: "production",
  name: "Craft Yew Handle",
  skillId: "woodworking",
  durationMs: 20_000,
  experiencePerAction: 59,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 50 }],
  inputs: [{ itemId: "yew-plank", quantity: 1 }],
  outputs: [{ itemId: "yew-handle", quantity: 1 }],
} satisfies ProductionActivityDefinition;
