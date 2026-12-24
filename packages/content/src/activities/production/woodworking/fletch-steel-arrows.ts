import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const fletchSteelArrows = {
  id: "fletch-steel-arrows",
  kind: "production",
  name: "Fletch Steel Arrows",
  skillId: "woodworking",
  durationMs: 30_000,
  experiencePerAction: 20,
  requiredFacility: ["workshop"],
  requirements: [{ skillId: "woodworking", level: 35 }],
  inputs: [
    { itemId: "steel-ingot", quantity: 1 },
    { itemId: "arrow-shaft", quantity: 25 },
    { itemId: "feather", quantity: 25 },
  ],
  outputs: [{ itemId: "steel-arrow", quantity: 25 }],
} satisfies ProductionActivityDefinition;
