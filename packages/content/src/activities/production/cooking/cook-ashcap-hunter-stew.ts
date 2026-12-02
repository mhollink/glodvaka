import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookAshcapHunterStew = {
  id: "cook-ashcap-hunter-stew",
  kind: "production",
  name: "Cook Ashcap Hunter Stew",
  skillId: "cooking",
  durationMs: 25000,
  experiencePerAction: 77,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 52,
    },
  ],
  inputs: [
    {
      itemId: "cooked-bear-meat",
      quantity: 1,
    },
    {
      itemId: "ashcap",
      quantity: 2,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "ashcap-hunter-stew",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
