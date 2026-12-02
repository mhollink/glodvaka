import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookSalmonAndKelp = {
  id: "cook-salmon-and-kelp",
  kind: "production",
  name: "Cook Salmon And Kelp",
  skillId: "cooking",
  durationMs: 22000,
  experiencePerAction: 58,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 46,
    },
  ],
  inputs: [
    {
      itemId: "cooked-salmon",
      quantity: 1,
    },
    {
      itemId: "kelp",
      quantity: 2,
    },
  ],
  outputs: [
    {
      itemId: "salmon-and-kelp",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
