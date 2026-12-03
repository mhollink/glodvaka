import type { ItemDefinition } from "@glodvaka/domain";

export const cookedHerring = {
  id: "cooked-herring",
  description:
    "A savoury herring cooked until its skin turns crisp and golden.",
  name: "Herring",
  stackable: false,
  icon: { name: "fish", color: "#C5A38A" },
  consumable: {
    kind: "food",
    heals: 4,
  },
} satisfies ItemDefinition;
