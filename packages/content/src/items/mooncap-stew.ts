import type { ItemDefinition } from "@glodvaka/domain";

export const mooncapStew = {
  value: 2_040,
  id: "mooncap-stew",
  category: "food",
  tier: 6,
  description:
    "A pale mushroom stew with a delicate aroma and a hint of midnight mystery.",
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
