import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookChickenFlatbread = {
  id: "cook-chicken-flatbread",
  kind: "production",
  name: "Cook Chicken Flatbread",
  skillId: "cooking",
  durationMs: 15000,
  experiencePerAction: 15,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 12,
    },
  ],
  inputs: [
    {
      itemId: "bread",
      quantity: 1,
    },
    {
      itemId: "cooked-chicken",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "chicken-flatbread",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
