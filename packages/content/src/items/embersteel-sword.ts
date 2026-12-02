import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelSword = {
  id: "embersteel-sword",
  name: "Embersteel Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 18, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 75 }],
  },
} satisfies ItemDefinition;
