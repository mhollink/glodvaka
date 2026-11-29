import type { ItemDefinition } from "@runemark/domain";

export const brassSword = {
  id: "brass-sword",
  name: "Brass Sword",
  stackable: false,
  icon: { name: "sword", color: "#D5AC70" },

  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: {
      maxHit: 1,
      accuracy: 0.05,
    },
  },
} satisfies ItemDefinition;
