import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelGreatSword = {
  id: "embersteel-great-sword",
  name: "Embersteel Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 43, accuracy: 0.05 },
    requirements: [
      { skillId: "attack", level: 75 },
      { skillId: "strength", level: 75 },
    ],
  },
} satisfies ItemDefinition;
