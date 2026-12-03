import type { ItemDefinition } from "@glodvaka/domain";

export const brassPickaxe = {
  id: "brass-pickaxe",
  name: "Brass Pickaxe",
  stackable: false,
  icon: { name: "pickaxe", color: "#D5AC70" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    requirements: [
      { skillId: "attack", level: 1 },
      { skillId: "mining", level: 1 },
    ],
  },
} satisfies ItemDefinition;
