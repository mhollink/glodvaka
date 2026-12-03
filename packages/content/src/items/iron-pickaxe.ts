import type { ItemDefinition } from "@glodvaka/domain";

export const ironPickaxe = {
  id: "iron-pickaxe",
  name: "Iron Pickaxe",
  description: "A mining tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#AAB8CA" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    requirements: [{ skillId: "mining", level: 15 }],
  },
} satisfies ItemDefinition;
