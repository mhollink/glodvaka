import type { ItemDefinition } from "@glodvaka/domain";

export const worldbreaker = {
  value: 100_000,
  id: "worldbreaker",
  category: "weapon",
  tier: 8,
  description:
    "A legendary weapon whose very name is spoken more quietly than most.",
  name: "Worldbreaker",
  stackable: false,
  icon: { name: "worldbreaker", color: "#F28B45" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 2,
    attackType: "melee",
    attackIntervalMs: 3600,
    bonuses: { maxHit: 54, accuracy: 0.08 },
    requirements: [{ skillId: "attack", level: 85 }],
  },
} satisfies ItemDefinition;
