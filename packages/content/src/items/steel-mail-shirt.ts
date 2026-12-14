import type { ItemDefinition } from "@glodvaka/domain";

export const steelMailShirt = {
  value: 320,
  id: "steel-mail-shirt",
  category: "armour",
  tier: 3,
  description:
    "A shirt of carefully linked well-tempered steel, a thousand small pieces working as one. The fitted metal shines beneath the scars of hard use.",
  name: "Steel Mail Shirt",
  stackable: false,
  icon: { name: "mail-shirt", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 23, ranged: 15, magic: -6 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
