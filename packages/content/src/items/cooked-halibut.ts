import type { ItemDefinition } from "@glodvaka/domain";

export const cookedHalibut = {
  value: 413,
  id: "cooked-halibut",
  category: "food",
  tier: 5,
  description:
    "A generous cut of halibut, firm and satisfying after a day at sea.",
  name: "Halibut",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 18,
  },
} satisfies ItemDefinition;
