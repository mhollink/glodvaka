import type { ItemDefinition } from "@glodvaka/domain";

export const ironMailShirt = {
  value: 320,
  id: "iron-mail-shirt",
  category: "armour",
  tier: 2,
  description:
    "A shirt of carefully linked dark forged iron, a thousand small pieces working as one. Its plain finish speaks of hard work, not noble titles.",
  name: "Iron Mail Shirt",
  stackable: false,
  icon: { name: "mail-shirt", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 15, ranged: 10, magic: -4 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
