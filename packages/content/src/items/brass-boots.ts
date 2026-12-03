import type { ItemDefinition } from "@glodvaka/domain";

export const brassBoots = {
  id: "brass-boots",
  name: "Brass Boots",
  stackable: false,
  icon: { name: "boots", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 2, ranged: 2, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
