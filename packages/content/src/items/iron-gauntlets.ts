import type { ItemDefinition } from "@glodvaka/domain";

export const ironGauntlets = {
  value: 120,
  id: "iron-gauntlets",
  category: "armour",
  tier: 2,
  description:
    "Articulated gauntlets of dark forged iron, fitted for a firm grip when courage wavers. Its plain finish speaks of hard work, not noble titles.",
  name: "Iron Gauntlets",
  stackable: false,
  icon: { name: "gloves", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "gloves",
    bonuses: {
      defense: { melee: 4, ranged: 3, magic: -1 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
