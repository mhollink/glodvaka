import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookHerring = {
  id: "cook-herring",
  kind: "production",
  name: "Cook Herring",
  skillId: "cooking",
  durationMs: 8000,
  experiencePerAction: 6,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 1,
    },
  ],
  inputs: [
    {
      itemId: "raw-herring",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-herring",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
