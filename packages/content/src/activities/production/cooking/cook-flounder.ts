import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookFlounder = {
  id: "cook-flounder",
  kind: "production",
  name: "Cook Flounder",
  skillId: "cooking",
  durationMs: 8000,
  experiencePerAction: 7,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 3,
    },
  ],
  inputs: [
    {
      itemId: "raw-flounder",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-flounder",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
