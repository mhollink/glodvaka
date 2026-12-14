import type { ItemDefinition } from "@glodvaka/domain";

export const bilberryBread = {
  value: 24,
  id: "bilberry-bread",
  category: "food",
  tier: 1,
  description:
    "A warm loaf streaked purple with berries, sweet enough to lighten a long journey.",
  name: "Bilberry Bread",
  stackable: false,
  icon: {
    name: "bread",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 10,
  },
} satisfies ItemDefinition;
