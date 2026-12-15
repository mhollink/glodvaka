import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverSword = {
  value: 4_395,
  id: "frostsilver-sword",
  category: "weapon",
  tier: 6,
  description:
    "A reliable sword of ice-bright frostsilver, made for the hand rather than the display rack. Its pale edge glitters like moonlight across frozen water.",
  name: "Frostsilver Short Sword",
  stackable: false,
  icon: { name: "sword", color: "#A8D9EE" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: { maxHit: 14, accuracy: 0.1 },
    requirements: [{ skillId: "attack", level: 60 }],
  },
} satisfies ItemDefinition;
