import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelPickaxe = {
  id: "silversteel-pickaxe",
  name: "Silversteel Pickaxe",
  description: "A mining tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#D3DCEB" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    requirements: [{ skillId: "mining", level: 40 }],
  },
} satisfies ItemDefinition;
