import type { ItemDefinition } from "@glodvaka/domain";

export const cookedEldorm = {
  id: "cooked-eldorm",
  name: "Eldorm",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 30,
  },
} satisfies ItemDefinition;
