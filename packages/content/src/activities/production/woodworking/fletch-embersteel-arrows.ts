import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const fletchEmbersteelArrows = {
  id: "fletch-embersteel-arrows",
  kind: "production",
  name: "Fletch Embersteel Arrows",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 203,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 80 }],
  inputs: [
    { itemId: "embersteel-ingot", quantity: 1 },
    { itemId: "arrow-shaft", quantity: 25 },
    { itemId: "feather", quantity: 25 },
  ],
  outputs: [{ itemId: "embersteel-arrow", quantity: 25 }],
} satisfies ProductionActivityDefinition;
