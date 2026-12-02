import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookDulseFishBroth = {
  id: "cook-dulse-fish-broth",
  kind: "production",
  name: "Cook Dulse Fish Broth",
  skillId: "cooking",
  durationMs: 18000,
  experiencePerAction: 30,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 29,
    },
  ],
  inputs: [
    {
      itemId: "cooked-trout",
      quantity: 1,
    },
    {
      itemId: "dulse",
      quantity: 2,
    },
  ],
  outputs: [
    {
      itemId: "dulse-fish-broth",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
