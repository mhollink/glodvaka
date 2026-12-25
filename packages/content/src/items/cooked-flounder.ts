import type { ItemDefinition } from "@glodvaka/domain";

export const cookedFlounder = {
  value: 30,
  id: "cooked-flounder",
  category: "food",
  tier: 1,
  description: "Tender flounder with crisp edges and a mild, salty sweetness.",
  name: "Flounder",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 6,
  },
} satisfies ItemDefinition;
