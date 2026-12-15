import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverGreatSword = {
  value: 11_720,
  id: "frostsilver-great-sword",
  category: "weapon",
  tier: 6,
  description:
    "An imposing greatsword of ice-bright frostsilver, its long edge made to command space. Its pale edge glitters like moonlight across frozen water.",
  name: "Frostsilver Great Sword",
  stackable: false,
  icon: { name: "great-sword", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3_600,
    bonuses: { maxHit: 35, accuracy: 0.05 },
    requirements: [
      { skillId: "attack", level: 60 },
      { skillId: "strength", level: 60 },
    ],
  },
} satisfies ItemDefinition;
