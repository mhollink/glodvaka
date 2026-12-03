import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverPickaxe = {
  id: "frostsilver-pickaxe",
  name: "Frostsilver Pickaxe",
  description:
    "A stout pickaxe tipped with ice-bright frostsilver, ready to challenge stone and stubborn veins. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "pickaxe", color: "#A8D9EE" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    tier: 6,
    requirements: [{ skillId: "mining", level: 60 }],
  },
} satisfies ItemDefinition;
