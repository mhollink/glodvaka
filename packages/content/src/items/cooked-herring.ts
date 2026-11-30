import type { ItemDefinition } from "@glodvaka/domain";

export const cookedHerring = {
  id: "cooked-herring",
  name: "Herring",
  stackable: false,
  icon: { name: "fish", color: "#C5A38A" },
  consumable: {
    kind: "food",
    heals: 4,
  },
} satisfies ItemDefinition;
