import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const fletchFrostsilverArrows = {
  id: "fletch-frostsilver-arrows",
  kind: "production",
  name: "Fletch Frostsilver Arrows",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 134,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 65 }],
  inputs: [
    { itemId: "frostsilver-ingot", quantity: 1 },
    { itemId: "arrow-shaft", quantity: 25 },
    { itemId: "feather", quantity: 25 },
  ],
  outputs: [{ itemId: "frostsilver-arrow", quantity: 25 }],
} satisfies ProductionActivityDefinition;
