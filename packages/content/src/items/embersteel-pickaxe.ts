import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelPickaxe = {
  id: "embersteel-pickaxe",
  name: "Embersteel Pickaxe",
  description:
    "A stout pickaxe tipped with ember-red embersteel, ready to challenge stone and stubborn veins. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#D85D39" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    tier: 7,
    requirements: [{ skillId: "mining", level: 75 }],
  },
} satisfies ItemDefinition;
