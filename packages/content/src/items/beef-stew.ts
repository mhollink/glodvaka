import type { ItemDefinition } from "@glodvaka/domain";

export const beefStew = {
  id: "beef-stew",
  name: "Beef Stew",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 16,
  },
} satisfies ItemDefinition;
