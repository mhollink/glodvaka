import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookElderberries = {
  id: "cook-elderberries",
  kind: "production",
  name: "Cook Cooked Elderberries",
  skillId: "cooking",
  durationMs: 20000,
  experiencePerAction: 15,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 1,
    },
  ],
  inputs: [
    {
      itemId: "elderberries",
      quantity: 4,
    },
  ],
  outputs: [
    {
      itemId: "cooked-elderberries",
      quantity: 4,
    },
  ],
} satisfies ProductionActivityDefinition;
