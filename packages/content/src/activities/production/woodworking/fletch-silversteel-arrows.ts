import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const fletchSilversteelArrows = {
  id: "fletch-silversteel-arrows",
  kind: "production",
  name: "Fletch Silversteel Arrows",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 20,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 55 }],
  inputs: [
    { itemId: "silversteel-ingot", quantity: 1 },
    { itemId: "arrow-shaft", quantity: 25 },
    { itemId: "feather", quantity: 25 },
  ],
  outputs: [{ itemId: "silversteel-arrow", quantity: 25 }],
} satisfies ProductionActivityDefinition;
