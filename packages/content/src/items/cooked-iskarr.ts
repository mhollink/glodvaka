import type { ItemDefinition } from "@glodvaka/domain";

export const cookedIskarr = {
  id: "cooked-iskarr",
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
