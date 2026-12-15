import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronGreatBattleaxe = {
  value: 4_680,
  id: "black-iron-great-battleaxe",
  category: "weapon",
  tier: 5,
  description:
    "A towering two-handed battleaxe of smoke-dark black iron, impossible to mistake for a woodsman's tool. Its dark edge seems to swallow the last light of day.",
  name: "Black Iron Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#4D515C" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 46, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 50 },
      { skillId: "strength", level: 50 },
    ],
  },
} satisfies ItemDefinition;
