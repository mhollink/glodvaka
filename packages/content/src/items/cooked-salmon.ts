import type { ItemDefinition } from "@glodvaka/domain";

export const cookedSalmon = {
  value: 165,
  id: "cooked-salmon",
  category: "food",
  tier: 4,
  description: "Rich pink salmon, cooked until it flakes beneath a knife.",
  name: "Salmon",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 14,
  },
} satisfies ItemDefinition;
