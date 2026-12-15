import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronLongSword = {
  value: 2_925,
  id: "black-iron-long-sword",
  category: "weapon",
  tier: 5,
  description:
    "A long sword of smoke-dark black iron, balanced for an experienced and steady hand. Its dark edge seems to swallow the last light of day.",
  name: "Black Iron Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#4D515C" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 17, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 50 }],
  },
} satisfies ItemDefinition;
