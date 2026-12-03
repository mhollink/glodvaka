import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelPickaxe = {
  id: "silversteel-pickaxe",
  name: "Silversteel Pickaxe",
  description:
    "A stout pickaxe tipped with pale silversteel, ready to challenge stone and stubborn veins. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#D3DCEB" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    tier: 4,
    requirements: [{ skillId: "mining", level: 40 }],
  },
} satisfies ItemDefinition;
