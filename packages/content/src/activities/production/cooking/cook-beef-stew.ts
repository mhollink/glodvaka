import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookBeefStew = {
  id: "cook-beef-stew",
  kind: "production",
  name: "Cook Beef Stew",
  skillId: "cooking",
  durationMs: 18000,
  experiencePerAction: 22,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 18,
    },
  ],
  inputs: [
    {
      itemId: "cooked-beef",
      quantity: 1,
    },
    {
      itemId: "chanterelle",
      quantity: 2,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "beef-stew",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
