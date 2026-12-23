import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookBreamOnHearthbread = {
  id: "cook-bream-on-hearthbread",
  kind: "production",
  name: "Cook Bream on Hearthbread",
  skillId: "cooking",
  durationMs: 13000,
  experiencePerAction: 13,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 12,
    },
  ],
  inputs: [
    {
      itemId: "cooked-bream",
      quantity: 1,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
    {
      itemId: "elderberries",
      quantity: 2,
    },
  ],
  outputs: [
    {
      itemId: "bream-on-hearthbread",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
