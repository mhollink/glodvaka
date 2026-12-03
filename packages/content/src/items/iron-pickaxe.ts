import type { ItemDefinition } from "@glodvaka/domain";

export const ironPickaxe = {
  id: "iron-pickaxe",
  name: "Iron Pickaxe",
  description:
    "A stout pickaxe tipped with dark forged iron, ready to challenge stone and stubborn veins. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#AAB8CA" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    tier: 2,
    requirements: [{ skillId: "mining", level: 15 }],
  },
} satisfies ItemDefinition;
