import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookCodChowder = {
  id: "cook-cod-chowder",
  kind: "production",
  name: "Cook Cod Chowder",
  skillId: "cooking",
  durationMs: 20000,
  experiencePerAction: 37,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 33,
    },
  ],
  inputs: [
    {
      itemId: "cooked-cod",
      quantity: 1,
    },
    {
      itemId: "dulse",
      quantity: 1,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cod-chowder",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
