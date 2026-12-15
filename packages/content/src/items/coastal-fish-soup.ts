import type { ItemDefinition } from "@glodvaka/domain";

export const coastalFishSoup = {
  value: 55,
  id: "coastal-fish-soup",
  category: "food",
  tier: 1,
  description:
    "A light fisher's broth with the briny scent of the Westshore tide.",
  name: "Coastal Fish Soup",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 10,
  },
} satisfies ItemDefinition;
