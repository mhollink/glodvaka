import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const craftOakArrowShafts = {
  id: "craft-oak-arrow-shafts",
  kind: "production",
  name: "Craft Arrow Shafts",
  skillId: "woodworking",
  durationMs: 12_000,
  experiencePerAction: 19,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 15 }],
  inputs: [{ itemId: "oak-log", quantity: 1 }],
  outputs: [{ itemId: "arrow-shaft", quantity: 25 }],
} satisfies ProductionActivityDefinition;
