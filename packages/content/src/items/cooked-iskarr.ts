import type { ItemDefinition } from "@glodvaka/domain";

export const cookedIskarr = {
  value: 1_035,
  id: "cooked-iskarr",
  category: "food",
  tier: 6,
  description: "A warming portion of Iskarr, delicate despite its icy origins.",
  name: "Iskarr",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 23,
  },
} satisfies ItemDefinition;
