import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverMailShirt = {
  value: 11_720,
  id: "frostsilver-mail-shirt",
  category: "armour",
  tier: 6,
  description:
    "A shirt of carefully linked ice-bright frostsilver, a thousand small pieces working as one. Frost-coloured metal recalls the stillness of northern snows.",
  name: "Frostsilver Mail Shirt",
  stackable: false,
  icon: { name: "mail-shirt", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "chest",
    bonuses: {
      defense: { melee: 49, ranged: 33, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
