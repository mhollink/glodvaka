import type { ItemDefinition } from "@runemark/domain";

export const ironSword = {
  id: "iron-sword",
  name: "Iron Sword",
  stackable: false,
  icon: { name: "sword", color: "#AAB8CA" },
  equipment: {
    kind: "weapon",
    slot: "main-hand",
    hands: 1,
    attackType: "melee",
    attackIntervalMs: 2_500,
    bonuses: {
      maxHit: 3,
      accuracy: 0.10,
    },
    requirements: [
      {skillId: "attack", level: 15}
    ]
  },
} satisfies ItemDefinition;
