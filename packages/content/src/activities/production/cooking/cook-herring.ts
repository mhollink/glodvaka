import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookHerring = {
  id: "cook-herring",
  kind: "production",
  name: "Cook Herring",
  skillId: "cooking",
  durationMs: 7500,
  experiencePerAction: 8,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 15,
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
