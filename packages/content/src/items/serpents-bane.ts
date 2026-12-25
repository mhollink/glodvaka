import type { ItemDefinition } from "@glodvaka/domain";

export const serpentsBane = {
  value: 1_175,
  id: "serpents-bane",
  category: "weapon",
  tier: 2,
  description:
    "Forged for those who stand between the peaceful roads of Goldvale and the men who would claim them.",
  name: "Serpent's Bane",
  stackable: false,
  icon: { name: "sword", color: "#E8E3AC" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 7, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 20 }],
  },
} satisfies ItemDefinition;
