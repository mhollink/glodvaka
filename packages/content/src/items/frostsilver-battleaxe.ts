import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverBattleaxe = {
  id: "frostsilver-battleaxe",
  name: "Frostsilver Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 32, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 60 }],
  },
} satisfies ItemDefinition;
