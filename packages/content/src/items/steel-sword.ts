import type { ItemDefinition } from "@glodvaka/domain";

export const steelSword = {
  id: "steel-sword",
  name: "Steel Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#8997A6" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 5, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 30 }],
  },
} satisfies ItemDefinition;
