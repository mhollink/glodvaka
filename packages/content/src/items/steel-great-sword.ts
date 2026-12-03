import type { ItemDefinition } from "@glodvaka/domain";

export const steelGreatSword = {
  id: "steel-great-sword",
  name: "Steel Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#8997A6" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 15, accuracy: 0.05 },
    requirements: [
      { skillId: "attack", level: 30 },
      { skillId: "strength", level: 30 },
    ],
  },
} satisfies ItemDefinition;
