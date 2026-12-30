import type { ItemDefinition } from "@glodvaka/domain";

export const ironPickaxe = {
  value: 205,
  id: "iron-pickaxe",
  category: "tool",
  name: "Iron Pickaxe",
  description:
    "A stout pickaxe tipped with dark forged iron, ready to challenge stone and stubborn veins.",
  stackable: false,
  icon: { name: "pickaxe", color: "#AAB8CA" },
  equipment: {
    kind: "tool",
    slot: "pickaxe",
    skillId: "mining",
    tier: 2,
    requirements: [{ skillId: "mining", level: 15 }],
  },
} satisfies ItemDefinition;
