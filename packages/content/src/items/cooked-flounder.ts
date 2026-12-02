import type { ItemDefinition } from "@glodvaka/domain";

export const cookedFlounder = {
  id: "cooked-flounder",
  name: "Flounder",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 4,
  },
} satisfies ItemDefinition;
