import type { ItemDefinition } from "@glodvaka/domain";

export const cloudberryPie = {
  id: "cloudberry-pie",
  name: "Cloudberry Pie",
  stackable: false,
  icon: {
    name: "bread",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 15,
  },
} satisfies ItemDefinition;
