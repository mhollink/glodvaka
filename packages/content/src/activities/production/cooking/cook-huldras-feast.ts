import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookHuldrasFeast = {
  id: "cook-huldras-feast",
  kind: "production",
  name: "Cook Huldra's Feast",
  skillId: "cooking",
  durationMs: 35000,
  experiencePerAction: 212,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 78,
    },
  ],
  inputs: [
    {
      itemId: "cooked-eldorm",
      quantity: 1,
    },
    {
      itemId: "huldras-crown",
      quantity: 1,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "huldras-feast",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
