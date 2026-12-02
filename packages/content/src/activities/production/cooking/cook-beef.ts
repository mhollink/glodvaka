import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookBeef = {
  id: "cook-beef",
  kind: "production",
  name: "Cook Beef",
  skillId: "cooking",
  durationMs: 10000,
  experiencePerAction: 10,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 10,
    },
  ],
  inputs: [
    {
      itemId: "raw-beef",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-beef",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
