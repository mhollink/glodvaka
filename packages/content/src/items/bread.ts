import type { ItemDefinition } from "@glodvaka/domain";

export const bread = {
  id: "bread",
  name: "Bread",
  stackable: false,
  icon: { name: "bread", color: "#D6A269" },
  consumable: {
    kind: "food",
    heals: 7,
  },
} satisfies ItemDefinition;
