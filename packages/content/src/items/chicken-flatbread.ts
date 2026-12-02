import type { ItemDefinition } from "@glodvaka/domain";

export const chickenFlatbread = {
  id: "chicken-flatbread",
  name: "Chicken Flatbread",
  stackable: false,
  icon: {
    name: "bread",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 12,
  },
} satisfies ItemDefinition;
