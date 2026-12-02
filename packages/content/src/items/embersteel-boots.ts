import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelBoots = {
  id: "embersteel-boots",
  name: "Embersteel Boots",
  stackable: false,
  icon: { name: "boots", color: "#D85D39" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 17, ranged: 14, magic: -4 },
    },
    requirements: [{ skillId: "defense", level: 75 }],
  },
} satisfies ItemDefinition;
