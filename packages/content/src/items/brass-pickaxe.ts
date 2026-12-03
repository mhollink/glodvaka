import type { ItemDefinition } from "@glodvaka/domain";

export const brassPickaxe = {
  id: "brass-pickaxe",
  name: "Brass Pickaxe",
  description: "A mining tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#D5AC70" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    requirements: [{ skillId: "mining", level: 1 }],
  },
} satisfies ItemDefinition;
