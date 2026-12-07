import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const bakeBread = {
  id: "bake-bread",
  kind: "production",
  name: "Bake Bread",
  skillId: "cooking",
  durationMs: 25000,
  experiencePerAction: 20,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 3,
    },
  ],
  inputs: [
    {
      itemId: "flour",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "bread",
      quantity: 2,
    },
  ],
} satisfies ProductionActivityDefinition;
