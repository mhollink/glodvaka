import type { ItemDefinition } from "@glodvaka/domain";

export const cookedTrout = {
  id: "cooked-trout",
  name: "Trout",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 9,
  },
} satisfies ItemDefinition;
