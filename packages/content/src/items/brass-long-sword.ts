import type { ItemDefinition } from "@runemark/domain";

export const brassLongSword = {
  id: "brass-long-sword",
  name: "Brass Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#D5AC70" },


  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: {
      maxHit: 3,
      accuracy: 0.05,
    },
  },
} satisfies ItemDefinition;
