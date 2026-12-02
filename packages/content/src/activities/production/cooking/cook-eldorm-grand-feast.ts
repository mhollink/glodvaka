import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookEldormGrandFeast = {
  id: "cook-eldorm-grand-feast",
  kind: "production",
  name: "Cook Eldorm Grand Feast",
  skillId: "cooking",
  durationMs: 40000,
  experiencePerAction: 278,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 85,
    },
  ],
  inputs: [
    {
      itemId: "cooked-eldorm",
      quantity: 1,
    },
    {
      itemId: "huldras-crown",
      quantity: 1,
    },
    {
      itemId: "mooncap",
      quantity: 1,
    },
    {
      itemId: "bread",
      quantity: 1,
    },
  ],
  outputs: [
    {
      itemId: "eldorm-grand-feast",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
