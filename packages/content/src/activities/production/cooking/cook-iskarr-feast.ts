import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookIskarrFeast = {
  id: "cook-iskarr-feast",
  kind: "production",
  name: "Cook Iskarr Feast",
  skillId: "cooking",
  durationMs: 30000,
  experiencePerAction: 134,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 65,
    },
  ],
  inputs: [
    {
      itemId: "cooked-iskarr",
      quantity: 1,
    },
    {
      itemId: "mooncap",
      quantity: 1,
    },
    {
      itemId: "kelp",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "iskarr-feast",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
