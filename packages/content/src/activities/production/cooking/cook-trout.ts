import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookTrout = {
  id: "cook-trout",
  kind: "production",
  name: "Cook Trout",
  skillId: "cooking",
  durationMs: 12000,
  experiencePerAction: 19,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 27,
    },
  ],
  inputs: [
    {
      itemId: "raw-trout",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-trout",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
