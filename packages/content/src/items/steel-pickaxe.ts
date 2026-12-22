import type { ItemDefinition } from "@glodvaka/domain";

export const steelPickaxe = {
  value: 480,
  id: "steel-pickaxe",
  category: "tool",
  name: "Steel Pickaxe",
  description:
    "A stout pickaxe tipped with well-tempered steel, ready to challenge stone and stubborn veins.",
  stackable: false,
  icon: { name: "pickaxe", color: "#8997A6" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    toolType: "pickaxe",
    tier: 3,
    requirements: [{ skillId: "mining", level: 30 }],
  },
} satisfies ItemDefinition;
