import type { ItemDefinition } from "@glodvaka/domain";

export const steelBoots = {
  id: "steel-boots",
  name: "Steel Boots",
  stackable: false,
  icon: { name: "boots", color: "#8997A6" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 6, ranged: 5, magic: -2 },
    },
    requirements: [{ skillId: "defense", level: 30 }],
  },
} satisfies ItemDefinition;
