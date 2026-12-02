import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookCod = {
  id: "cook-cod",
  kind: "production",
  name: "Cook Cod",
  skillId: "cooking",
  durationMs: 14000,
  experiencePerAction: 24,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 30,
    },
  ],
  inputs: [
    {
      itemId: "raw-cod",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-cod",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
