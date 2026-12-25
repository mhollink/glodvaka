import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const fletchIronArrows = {
  id: "fletch-iron-arrows",
  kind: "production",
  name: "Fletch Iron Arrows",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 39,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 20 }],
  inputs: [
    { itemId: "iron-ingot", quantity: 1 },
    { itemId: "arrow-shaft", quantity: 25 },
    { itemId: "feather", quantity: 25 },
  ],
  outputs: [{ itemId: "iron-arrow", quantity: 25 }],
} satisfies ProductionActivityDefinition;
