import type { ItemDefinition } from "@glodvaka/domain";

export const brassMailShirt = {
  id: "brass-mail-shirt",
  name: "Brass Mail Shirt",
  stackable: false,
  icon: { name: "mail-shirt", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 8, ranged: 5, magic: -2 },
    },
  },
} satisfies ItemDefinition;
