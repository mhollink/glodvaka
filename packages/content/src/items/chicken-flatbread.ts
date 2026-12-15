import type { ItemDefinition } from "@glodvaka/domain";

export const chickenFlatbread = {
  value: 30,
  id: "chicken-flatbread",
  category: "food",
  tier: 1,
  description:
    "Warm flatbread wrapped around roasted chicken, made for eating by the road.",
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
