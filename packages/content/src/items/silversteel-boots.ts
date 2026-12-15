import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelBoots = {
  value: 705,
  id: "silversteel-boots",
  category: "armour",
  tier: 4,
  description:
    "Heavy boots trimmed with pale silversteel, ready for miles of stone and mud. The pale metal catches the smallest light in the darkest hall.",
  name: "Silversteel Boots",
  stackable: false,
  icon: { name: "boots", color: "#D3DCEB" },
  equipment: {
    kind: "wearable",
    slot: "boots",
    bonuses: {
      defense: { melee: 8, ranged: 6, magic: 4 },
    },
    requirements: [{ skillId: "defense", level: 40 }],
  },
} satisfies ItemDefinition;
