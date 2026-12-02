import type { ItemDefinition } from "@glodvaka/domain";

export const cookedCod = {
  id: "cooked-cod",
  name: "Cod",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 11,
  },
} satisfies ItemDefinition;
