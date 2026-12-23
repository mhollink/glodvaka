import type { ItemDefinition } from "@glodvaka/domain";

export const wornPickaxe = {
  id: "worn-pickaxe",
  name: "Worn Pickaxe",
  category: "tool",
  description:
    "Its point has dulled against a thousand stones, but the old handle still holds firm.",
  stackable: false,
  icon: { name: "pickaxe", color: "#9D8F6072" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "mining",
    toolType: "pickaxe",
    tier: 0,
    requirements: [{ skillId: "mining", level: 1 }],
  },
} satisfies ItemDefinition;
