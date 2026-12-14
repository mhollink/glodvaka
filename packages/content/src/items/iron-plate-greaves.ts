import type { ItemDefinition } from "@glodvaka/domain";

export const ironPlateGreaves = {
  value: 162,
  id: "iron-plate-greaves",
  category: "armour",
  tier: 2,
  description:
    "Shaped greaves of dark forged iron, guarding each step across unfriendly ground. Its plain finish speaks of hard work, not noble titles.",
  name: "Iron Plate Greaves",
  stackable: false,
  icon: { name: "plate-legs", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 15, ranged: 12, magic: -7 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
