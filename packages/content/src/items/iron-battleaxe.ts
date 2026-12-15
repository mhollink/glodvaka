import type { ItemDefinition } from "@glodvaka/domain";

export const ironBattleaxe = {
  value: 200,
  id: "iron-battleaxe",
  category: "weapon",
  tier: 2,
  description:
    "A broad-headed battleaxe of dark forged iron, made for decisive strikes rather than graceful ones. Dark forge marks trace the length of the edge.",
  name: "Iron Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#AAB8CA" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 8, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 15 }],
  },
} satisfies ItemDefinition;
