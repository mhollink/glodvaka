import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookPorkAndMorelStew = {
  id: "cook-pork-and-morel-stew",
  kind: "production",
  name: "Cook Pork And Morel Stew",
  skillId: "cooking",
  durationMs: 22000,
  experiencePerAction: 44,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 36,
    },
  ],
  inputs: [
    {
      itemId: "cooked-pork",
      quantity: 1,
    },
    {
      itemId: "morel",
      quantity: 2,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "pork-and-morel-stew",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
