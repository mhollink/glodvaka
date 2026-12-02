import type { ItemDefinition } from "@glodvaka/domain";

export const bilberryBread = {
  id: "bilberry-bread",
  name: "Bilberry Bread",
  stackable: false,
  icon: {
    name: "bread",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 10,
  },
} satisfies ItemDefinition;
