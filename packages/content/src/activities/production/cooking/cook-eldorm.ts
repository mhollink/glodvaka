import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookEldorm = {
  id: "cook-eldorm",
  kind: "production",
  name: "Cook Eldorm",
  skillId: "cooking",
  durationMs: 30000,
  experiencePerAction: 171,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 75,
    },
  ],
  inputs: [
    {
      itemId: "raw-eldorm",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-eldorm",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
