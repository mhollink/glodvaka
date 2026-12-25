import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const fletchBrassArrows = {
  id: "fletch-brass-arrows",
  kind: "production",
  name: "Fletch Brass Arrows",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 22,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 5 }],
  inputs: [
    { itemId: "brass-ingot", quantity: 1 },
    { itemId: "arrow-shaft", quantity: 25 },
    { itemId: "feather", quantity: 25 },
  ],
  outputs: [{ itemId: "arrow", quantity: 25 }],
} satisfies ProductionActivityDefinition;
