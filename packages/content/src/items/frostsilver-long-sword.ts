import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverLongSword = {
  value: 7_325,
  id: "frostsilver-long-sword",
  category: "weapon",
  tier: 6,
  description:
    "A long sword of ice-bright frostsilver, balanced for an experienced and steady hand. Its pale edge glitters like moonlight across frozen water.",
  name: "Frostsilver Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 21, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 60 }],
  },
} satisfies ItemDefinition;
