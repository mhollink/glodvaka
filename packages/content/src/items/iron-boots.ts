import type { ItemDefinition } from "@glodvaka/domain";

export const ironBoots = {
  value: 120,
  id: "iron-boots",
  category: "armour",
  tier: 2,
  description:
    "Heavy boots trimmed with dark forged iron, ready for miles of stone and mud. Its plain finish speaks of hard work, not noble titles.",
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
