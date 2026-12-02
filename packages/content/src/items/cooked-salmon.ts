import type { ItemDefinition } from "@glodvaka/domain";

export const cookedSalmon = {
  id: "cooked-salmon",
  name: "Salmon",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 14,
  },
} satisfies ItemDefinition;
