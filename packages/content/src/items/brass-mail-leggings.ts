import type { ItemDefinition } from "@glodvaka/domain";

export const brassMailLeggings = {
  id: "brass-mail-leggings",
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
