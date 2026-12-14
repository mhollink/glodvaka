import type { ItemDefinition } from "@glodvaka/domain";

export const steelBoots = {
  value: 120,
  id: "steel-boots",
  category: "armour",
  tier: 3,
  description:
    "Heavy boots trimmed with well-tempered steel, ready for miles of stone and mud. The fitted metal shines beneath the scars of hard use.",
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
