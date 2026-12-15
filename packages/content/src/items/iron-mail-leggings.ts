import type { ItemDefinition } from "@glodvaka/domain";

export const ironMailLeggings = {
  value: 240,
  id: "iron-mail-leggings",
  category: "armour",
  tier: 2,
  description:
    "Interlocked rings of dark forged iron, draped to protect without stealing every step. Its plain finish speaks of hard work, not noble titles.",
  name: "Iron Mail Leggings",
  stackable: false,
  icon: { name: "mail-legs", color: "#AAB8CA" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 10, ranged: 7, magic: -3 },
    },
    requirements: [{ skillId: "defense", level: 15 }],
  },
} satisfies ItemDefinition;
