import type { ItemDefinition } from "@glodvaka/domain";

export const brassGreatSword = {
  id: "brass-great-sword",
  name: "Brass Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#D5AC70" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 4, accuracy: 0.0 },
    requirements: [
      { skillId: "attack", level: 1 },
      { skillId: "strength", level: 1 },
    ],
  },
} satisfies ItemDefinition;
