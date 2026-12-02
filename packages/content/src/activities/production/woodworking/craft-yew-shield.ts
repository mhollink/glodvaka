import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftYewShield = {
  id: "craft-yew-shield",
  kind: "production",
  name: "Craft Yew Shield",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 94,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 52 }],
  inputs: [{ itemId: "yew-plank", quantity: 3 }],
  outputs: [{ itemId: "yew-shield", quantity: 1 }],
} satisfies ProductionActivityDefinition;
