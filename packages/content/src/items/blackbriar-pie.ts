import type { ItemDefinition } from "@glodvaka/domain";

export const blackbriarPie = {
  value: 590,
  id: "blackbriar-pie",
  category: "food",
  tier: 4,
  description:
    "A dark-crusted pie filled with sharp blackbriar berries and a little hard-won sweetness.",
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
