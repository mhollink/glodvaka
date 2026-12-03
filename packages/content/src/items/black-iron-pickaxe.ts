import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronPickaxe = {
  id: "black-iron-pickaxe",
  name: "Black Iron Pickaxe",
  description:
    "A stout pickaxe tipped with smoke-dark black iron, ready to challenge stone and stubborn veins. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#4D515C" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    tier: 5,
    requirements: [{ skillId: "mining", level: 50 }],
  },
} satisfies ItemDefinition;
