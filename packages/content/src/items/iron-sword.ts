import type { ItemDefinition } from "@glodvaka/domain";

export const ironSword = {
  value: 120,
  id: "iron-sword",
  category: "weapon",
  tier: 2,
  description:
    "A reliable sword of dark forged iron, made for the hand rather than the display rack. Dark forge marks trace the length of the edge.",
  name: "Iron Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#AAB8CA" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 3, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 15 }],
  },
} satisfies ItemDefinition;
