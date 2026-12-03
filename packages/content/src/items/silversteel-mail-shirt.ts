import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelMailShirt = {
  id: "silversteel-mail-shirt",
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
