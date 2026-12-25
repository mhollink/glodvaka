import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftYewArrowShafts = {
  id: "craft-yew-arrow-shafts",
  kind: "production",
  name: "Craft Arrow Shafts (Yew)",
  skillId: "woodworking",
  durationMs: 12_000,
  experiencePerAction: 35,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 50 }],
  inputs: [{ itemId: "yew-log", quantity: 1 }],
  outputs: [{ itemId: "arrow-shaft", quantity: 110 }],
} satisfies ProductionActivityDefinition;
