import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookMooncapStew = {
  id: "cook-mooncap-stew",
  kind: "production",
  name: "Cook Mooncap Stew",
  skillId: "cooking",
  durationMs: 28000,
  experiencePerAction: 114,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 62,
    },
  ],
  inputs: [
    {
      itemId: "cooked-bear-meat",
      quantity: 1,
    },
    {
      itemId: "mooncap",
      quantity: 2,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "mooncap-stew",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
