import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelPickaxe = {
  value: 18_305,
  id: "embersteel-pickaxe",
  category: "tool",
  name: "Embersteel Pickaxe",
  description:
    "A stout pickaxe tipped with ember-red embersteel, ready to challenge stone and stubborn veins.",
  stackable: false,
  icon: { name: "pickaxe", color: "#D85D39" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    toolType: "pickaxe",
    tier: 7,
    requirements: [{ skillId: "mining", level: 75 }],
  },
} satisfies ItemDefinition;
