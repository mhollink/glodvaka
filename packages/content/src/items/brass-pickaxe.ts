import type { ItemDefinition } from "@glodvaka/domain";

export const brassPickaxe = {
  value: 80,
  id: "brass-pickaxe",
  category: "tool",
  name: "Brass Pickaxe",
  description:
    "A stout pickaxe tipped with warm golden brass, ready to challenge stone and stubborn veins.",
  stackable: false,
  icon: { name: "pickaxe", color: "#D5AC70" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    toolType: "pickaxe",
    tier: 1,
    requirements: [{ skillId: "mining", level: 1 }],
  },
} satisfies ItemDefinition;
