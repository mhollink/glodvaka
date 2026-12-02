import type { ItemDefinition } from "@glodvaka/domain";

export const blackbriarPie = {
  id: "blackbriar-pie",
  name: "Blackbriar Pie",
  stackable: false,
  icon: {
    name: "bread",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 23,
  },
} satisfies ItemDefinition;
