import type { ItemDefinition } from "@glodvaka/domain";

export const brassSword = {
  id: "brass-sword",
  name: "Brass Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#D5AC70" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 1, accuracy: 0.05 },
    requirements: [{ skillId: "attack", level: 1 }],
  },
} satisfies ItemDefinition;
