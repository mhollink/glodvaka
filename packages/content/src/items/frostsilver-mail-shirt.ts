import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverMailShirt = {
  id: "frostsilver-mail-shirt",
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
