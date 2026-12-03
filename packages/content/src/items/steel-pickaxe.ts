import type { ItemDefinition } from "@glodvaka/domain";

export const steelPickaxe = {
  id: "steel-pickaxe",
  name: "Steel Pickaxe",
  description:
    "A stout pickaxe tipped with well-tempered steel, ready to challenge stone and stubborn veins. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#8997A6" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    tier: 3,
    requirements: [{ skillId: "mining", level: 30 }],
  },
} satisfies ItemDefinition;
