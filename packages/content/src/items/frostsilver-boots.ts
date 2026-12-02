import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverBoots = {
  id: "frostsilver-boots",
  name: "Frostsilver Boots",
  stackable: false,
  icon: { name: "boots", color: "#A8D9EE" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 13, ranged: 10, magic: 9 },
    },
    requirements: [{ skillId: "defense", level: 60 }],
  },
} satisfies ItemDefinition;
