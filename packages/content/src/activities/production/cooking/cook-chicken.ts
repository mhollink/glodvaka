import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookChicken = {
  id: "cook-chicken",
  kind: "production",
  name: "Cook Chicken",
  skillId: "cooking",
  durationMs: 8000,
  experiencePerAction: 7,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 5,
    },
  ],
  inputs: [
    {
      itemId: "raw-chicken",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-chicken",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
