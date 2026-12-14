import type { ItemDefinition } from "@glodvaka/domain";

export const ironGreatBattleaxe = {
  value: 144,
  id: "iron-great-battleaxe",
  category: "weapon",
  tier: 2,
  description:
    "A towering two-handed battleaxe of dark forged iron, impossible to mistake for a woodsman's tool. Dark forge marks trace the length of the edge.",
  name: "Iron Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#AAB8CA" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 16, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 15 },
      { skillId: "strength", level: 15 },
    ],
  },
} satisfies ItemDefinition;
