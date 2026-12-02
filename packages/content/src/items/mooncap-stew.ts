import type { ItemDefinition } from "@glodvaka/domain";

export const mooncapStew = {
  id: "mooncap-stew",
  name: "Mooncap Stew",
  stackable: false,
  icon: {
    name: "cooking-pot",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 33,
  },
} satisfies ItemDefinition;
