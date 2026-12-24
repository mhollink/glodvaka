import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const fletchBlackIronArrows = {
  id: "fletch-black-iron-arrows",
  kind: "production",
  name: "Fletch Black Iron Arrows",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 20,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 45 }],
  inputs: [
    { itemId: "black-iron-ingot", quantity: 1 },
    { itemId: "arrow-shaft", quantity: 25 },
    { itemId: "feather", quantity: 25 },
  ],
  outputs: [{ itemId: "black-iron-arrow", quantity: 25 }],
} satisfies ProductionActivityDefinition;
