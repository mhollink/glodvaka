import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookChanterelleSoup = {
  id: "cook-chanterelle-soup",
  kind: "production",
  name: "Cook Chanterelle Soup",
  skillId: "cooking",
  durationMs: 15000,
  experiencePerAction: 17,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 16,
    },
  ],
  inputs: [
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
      itemId: "chanterelle-soup",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
