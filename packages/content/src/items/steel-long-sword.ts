import type { ItemDefinition } from "@glodvaka/domain";

export const steelLongSword = {
  value: 475,
  id: "steel-long-sword",
  category: "weapon",
  tier: 3,
  description:
    "A long sword of well-tempered steel, balanced for an experienced and steady hand. A crisp ring follows each movement of the polished edge.",
  name: "Steel Long Sword",
  stackable: false,
  icon: { name: "long-sword", color: "#8997A6" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 3_000,
    bonuses: { maxHit: 9, accuracy: 0.075 },
    requirements: [{ skillId: "attack", level: 30 }],
  },
} satisfies ItemDefinition;
