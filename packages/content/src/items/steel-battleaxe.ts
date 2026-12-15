import type { ItemDefinition } from "@glodvaka/domain";

export const steelBattleaxe = {
  value: 475,
  id: "steel-battleaxe",
  category: "weapon",
  tier: 3,
  description:
    "A broad-headed battleaxe of well-tempered steel, made for decisive strikes rather than graceful ones. A crisp ring follows each movement of the polished edge.",
  name: "Steel Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#8997A6" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 14, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 30 }],
  },
} satisfies ItemDefinition;
