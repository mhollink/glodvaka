import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelBattleaxe = {
  id: "silversteel-battleaxe",
  name: "Silversteel Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#D3DCEB" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 20, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 40 }],
  },
} satisfies ItemDefinition;
