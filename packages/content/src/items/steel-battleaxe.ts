import type { ItemDefinition } from "@glodvaka/domain";

export const steelBattleaxe = {
  id: "steel-battleaxe",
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
