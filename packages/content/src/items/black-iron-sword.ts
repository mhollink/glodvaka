import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronSword = {
  value: 1_755,
  id: "black-iron-sword",
  category: "weapon",
  tier: 5,
  description:
    "A reliable sword of smoke-dark black iron, made for the hand rather than the display rack. Its dark edge seems to swallow the last light of day.",
  name: "Black Iron Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#4D515C" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 11, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 50 }],
  },
} satisfies ItemDefinition;
