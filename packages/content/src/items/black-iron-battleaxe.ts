import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronBattleaxe = {
  value: 2_925,
  id: "black-iron-battleaxe",
  category: "weapon",
  tier: 5,
  description:
    "A broad-headed battleaxe of smoke-dark black iron, made for decisive strikes rather than graceful ones. Its dark edge seems to swallow the last light of day.",
  name: "Black Iron Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#4D515C" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 26, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 50 }],
  },
} satisfies ItemDefinition;
