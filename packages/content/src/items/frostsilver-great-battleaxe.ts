import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverGreatBattleaxe = {
  value: 11_720,
  id: "frostsilver-great-battleaxe",
  category: "weapon",
  tier: 6,
  description:
    "A towering two-handed battleaxe of ice-bright frostsilver, impossible to mistake for a woodsman's tool. Its pale edge glitters like moonlight across frozen water.",
  name: "Frostsilver Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4_500,
    bonuses: { maxHit: 56, accuracy: -0.04 },
    requirements: [
      { skillId: "attack", level: 60 },
      { skillId: "strength", level: 60 },
    ],
  },
} satisfies ItemDefinition;
