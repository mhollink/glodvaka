import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelMailShirt = {
  value: 29_280,
  id: "embersteel-mail-shirt",
  category: "armour",
  tier: 7,
  description:
    "A shirt of carefully linked ember-red embersteel, a thousand small pieces working as one. The dark red sheen recalls coals buried beneath ash.",
  name: "Embersteel Mail Shirt",
  stackable: false,
  icon: { name: "mail-shirt", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 64, ranged: 43, magic: -17 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
