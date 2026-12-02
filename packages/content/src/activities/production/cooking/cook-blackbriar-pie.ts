import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookBlackbriarPie = {
  id: "cook-blackbriar-pie",
  kind: "production",
  name: "Cook Blackbriar Pie",
  skillId: "cooking",
  durationMs: 22000,
  experiencePerAction: 52,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 42,
    },
  ],
  inputs: [
    {
      itemId: "flour",
      quantity: 1,
    },
    {
      itemId: "blackbriar-berries",
      quantity: 3,
    },
  ],
  outputs: [
    {
      itemId: "blackbriar-pie",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
