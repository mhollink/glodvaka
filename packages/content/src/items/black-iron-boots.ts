import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronBoots = {
  id: "black-iron-boots",
  name: "Black Iron Boots",
  stackable: false,
  icon: { name: "boots", color: "#4D515C" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 11, ranged: 8, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 50 }],
  },
} satisfies ItemDefinition;
