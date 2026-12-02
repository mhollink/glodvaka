import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookBilberryBread = {
  id: "cook-bilberry-bread",
  kind: "production",
  name: "Cook Bilberry Bread",
  skillId: "cooking",
  durationMs: 12000,
  experiencePerAction: 11,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 8,
    },
  ],
  inputs: [
    {
      itemId: "bread",
      quantity: 1,
    },
    {
      itemId: "bilberries",
      quantity: 2,
    },
  ],
  outputs: [
    {
      itemId: "bilberry-bread",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
