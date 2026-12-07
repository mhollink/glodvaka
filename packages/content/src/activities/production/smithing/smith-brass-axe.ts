import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const smithBrassAxe = {
  id: "smith-brass-axe",
  kind: "production",
  name: "Create Brass Hatchet",
  skillId: "smithing",
  durationMs: 30_000,
  experiencePerAction: 21,
  requiredFacility: ["forge"],
  requirements: [{ skillId: "smithing", level: 1 }],
  inputs: [
    { itemId: "birch-handle", quantity: 1 },
    { itemId: "brass-ingot", quantity: 2 },
  ],
  outputs: [{ itemId: "brass-axe", quantity: 1 }],
} satisfies ProductionActivityDefinition;
