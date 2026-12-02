import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverSword = {
  id: "frostsilver-sword",
  name: "Frostsilver Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 14, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 60 }],
  },
} satisfies ItemDefinition;
