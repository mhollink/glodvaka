import type { ItemDefinition } from "@glodvaka/domain";

export const chanterelleSoup = {
  id: "chanterelle-soup",
  name: "Chanterelle Soup",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 11,
  },
} satisfies ItemDefinition;
