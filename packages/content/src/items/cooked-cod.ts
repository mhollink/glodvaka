import type { ItemDefinition } from "@glodvaka/domain";

export const cookedCod = {
  id: "cooked-cod",
  description:
    "Flaky white cod, gently cooked with the taste of the northern sea.",
  name: "Cod",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C69D76",
  },
  consumable: {
    kind: "food",
    heals: 11,
  },
} satisfies ItemDefinition;
