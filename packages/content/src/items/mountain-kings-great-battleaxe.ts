import type { ItemDefinition } from "@glodvaka/domain";

export const mountainKingsGreatBattleaxe = {
  value: 40_000,
  id: "mountain-kings-great-battleaxe",
  category: "weapon",
  tier: 7,
  description:
    "A colossal axe that looks less forged than hewn from a mountain's fury.",
  name: "Mountain King’s Great Battleaxe",
  stackable: false,
  icon: { name: "great-battleaxe", color: "#9A9186" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 4500,
    bonuses: { maxHit: 59, accuracy: 0.02 },
    requirements: [
      { skillId: "attack", level: 75 },
      { skillId: "strength", level: 75 },
    ],
  },
} satisfies ItemDefinition;
