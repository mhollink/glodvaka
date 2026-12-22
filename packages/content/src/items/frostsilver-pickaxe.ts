import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverPickaxe = {
  value: 7_330,
  id: "frostsilver-pickaxe",
  category: "tool",
  name: "Frostsilver Pickaxe",
  description:
    "A stout pickaxe tipped with ice-bright frostsilver, ready to challenge stone and stubborn veins.",
  stackable: false,
  icon: { name: "pickaxe", color: "#A8D9EE" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    toolType: "pickaxe",
    tier: 6,
    requirements: [{ skillId: "mining", level: 60 }],
  },
} satisfies ItemDefinition;
