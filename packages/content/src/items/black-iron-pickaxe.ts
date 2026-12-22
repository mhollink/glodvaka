import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronPickaxe = {
  value: 2_930,
  id: "black-iron-pickaxe",
  category: "tool",
  name: "Black Iron Pickaxe",
  description:
    "A stout pickaxe tipped with smoke-dark black iron, ready to challenge stone and stubborn veins.",
  stackable: false,
  icon: { name: "pickaxe", color: "#4D515C" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    toolType: "pickaxe",
    tier: 5,
    requirements: [{ skillId: "mining", level: 50 }],
  },
} satisfies ItemDefinition;
