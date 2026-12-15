import type { ItemDefinition } from "@glodvaka/domain";

export const cloudberryPie = {
  value: 120,
  id: "cloudberry-pie",
  category: "food",
  tier: 2,
  description:
    "A bright, golden pie that brings a little summer to the coldest table.",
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
