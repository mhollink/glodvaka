import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelBattleaxe = {
  id: "embersteel-battleaxe",
  name: "Embersteel Battleaxe",
  stackable: false,
  icon: { name: "battleaxe", color: "#D85D39" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_500,
    bonuses: { maxHit: 39, accuracy: 0.0 },
    requirements: [{ skillId: "attack", level: 75 }],
  },
} satisfies ItemDefinition;
