import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookHalibut = {
  id: "cook-halibut",
  kind: "production",
  name: "Cook Halibut",
  skillId: "cooking",
  durationMs: 20000,
  experiencePerAction: 58,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 50,
    },
  ],
  inputs: [
    {
      itemId: "raw-halibut",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-halibut",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
