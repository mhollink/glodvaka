import type { ItemDefinition } from "@glodvaka/domain";

export const brassMailLeggings = {
  value: 90,
  id: "brass-mail-leggings",
  category: "armour",
  tier: 1,
  description:
    "Interlocked rings of warm golden brass, draped to protect without stealing every step. A warm brass gleam catches at every rivet.",
  name: "Brass Mail Leggings",
  stackable: false,
  icon: { name: "mail-legs", color: "#D5AC70" },
  equipment: {
    kind: "wearable",
    slot: "legs",
    bonuses: {
      defense: { melee: 5, ranged: 4, magic: -2 },
    },
    requirements: [{ skillId: "defense", level: 1 }],
  },
} satisfies ItemDefinition;
