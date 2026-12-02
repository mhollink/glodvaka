import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const millFlour = {
  id: "mill-flour",
  kind: "production",
  name: "Mill Flour",
  skillId: "cooking",
  durationMs: 10000,
  experiencePerAction: 8,
  requiredFacility: ["mill"],
  requirements: [
    {
      skillId: "cooking",
      level: 1,
    },
  ],
  inputs: [
    {
      itemId: "wheat",
      quantity: 4,
    },
  ],
  outputs: [
    {
      itemId: "flour",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
