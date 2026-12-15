import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelMailShirt = {
  value: 1_880,
  id: "silversteel-mail-shirt",
  category: "armour",
  tier: 4,
  description:
    "A shirt of carefully linked pale silversteel, a thousand small pieces working as one. The pale metal catches the smallest light in the darkest hall.",
  name: "Silversteel Mail Shirt",
  stackable: false,
  icon: { name: "mail-shirt", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 28, ranged: 19, magic: -2 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
