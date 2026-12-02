import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookSalmon = {
  id: "cook-salmon",
  kind: "production",
  name: "Cook Salmon",
  skillId: "cooking",
  durationMs: 16000,
  experiencePerAction: 36,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 40,
    },
  ],
  inputs: [
    {
      itemId: "raw-salmon",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "cooked-salmon",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
