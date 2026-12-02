import type { ItemDefinition } from "@glodvaka/domain";

export const cookedHalibut = {
  id: "cooked-halibut",
  name: "Halibut",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 18,
  },
} satisfies ItemDefinition;
