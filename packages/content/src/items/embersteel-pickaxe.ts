import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelPickaxe = {
  id: "embersteel-pickaxe",
  name: "Embersteel Pickaxe",
  description: "A mining tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#D85D39" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    requirements: [{ skillId: "mining", level: 75 }],
  },
} satisfies ItemDefinition;
