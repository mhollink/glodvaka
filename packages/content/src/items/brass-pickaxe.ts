import type { ItemDefinition } from "@glodvaka/domain";

export const brassPickaxe = {
  id: "brass-pickaxe",
  name: "Brass Pickaxe",
  description:
    "A stout pickaxe tipped with warm golden brass, ready to challenge stone and stubborn veins. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#D5AC70" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    tier: 1,
    requirements: [{ skillId: "mining", level: 1 }],
  },
} satisfies ItemDefinition;
