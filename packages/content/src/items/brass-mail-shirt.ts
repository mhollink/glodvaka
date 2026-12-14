import type { ItemDefinition } from "@glodvaka/domain";

export const brassMailShirt = {
  value: 120,
  id: "brass-mail-shirt",
  category: "armour",
  tier: 1,
  description:
    "A shirt of carefully linked warm golden brass, a thousand small pieces working as one. A warm brass gleam catches at every rivet.",
  name: "Brass Mail Shirt",
  stackable: false,
  icon: { name: "mail-shirt", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 8, ranged: 5, magic: -2 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
