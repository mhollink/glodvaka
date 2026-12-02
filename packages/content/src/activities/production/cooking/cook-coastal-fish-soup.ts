import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookCoastalFishSoup = {
  id: "cook-coastal-fish-soup",
  kind: "production",
  name: "Cook Coastal Fish Soup",
  skillId: "cooking",
  durationMs: 15000,
  experiencePerAction: 16,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 14,
    },
  ],
  inputs: [
    {
      itemId: "cooked-herring",
      quantity: 1,
    },
    {
      itemId: "sea-lettuce",
      quantity: 2,
    },
  ],
  outputs: [
    {
      itemId: "coastal-fish-soup",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
