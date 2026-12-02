import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookHalibutFeast = {
  id: "cook-halibut-feast",
  kind: "production",
  name: "Cook Halibut Feast",
  skillId: "cooking",
  durationMs: 26000,
  experiencePerAction: 87,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 55,
    },
  ],
  inputs: [
    {
      itemId: "cooked-halibut",
      quantity: 1,
    },
    {
      itemId: "ashcap",
      quantity: 1,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "halibut-feast",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
