import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookHunterStew = {
  id: "cook-hunter-stew",
  kind: "production",
  name: "Cook Hunter Stew",
  skillId: "cooking",
  durationMs: 20000,
  experiencePerAction: 28,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 23,
    },
  ],
  inputs: [
    {
      itemId: "cooked-bear-meat",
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
      itemId: "hunter-stew",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
