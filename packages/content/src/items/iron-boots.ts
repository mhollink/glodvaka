import type { ItemDefinition } from "@glodvaka/domain";

export const ironBoots = {
  id: "iron-boots",
  name: "Iron Boots",
  stackable: false,
  icon: { name: "boots", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 4, ranged: 3, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
