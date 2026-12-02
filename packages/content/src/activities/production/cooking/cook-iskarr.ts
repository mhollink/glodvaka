import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookIskarr = {
  id: "cook-iskarr",
  kind: "production",
  name: "Cook Iskarr",
  skillId: "cooking",
  durationMs: 24000,
  experiencePerAction: 92,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 60,
    },
  ],
  inputs: [
    {
      itemId: "raw-iskarr",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-iskarr",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
