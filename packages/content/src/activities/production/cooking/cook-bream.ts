import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookBream = {
  id: "cook-bream",
  kind: "production",
  name: "Cook Bream",
  skillId: "cooking",
  durationMs: 8000,
  experiencePerAction: 6,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 1,
    },
  ],
  inputs: [
    {
      itemId: "raw-bream",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-bream",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
