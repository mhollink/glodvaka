import type { ItemDefinition } from "@glodvaka/domain";

export const wornHatchet = {
  value: 80,
  id: "worn-hatchet",
  category: "tool",
  description:
    "A rusted iron hatchet. It bears the marks of countless winters.",
  name: "Worn Hatchet",
  stackable: false,
  icon: { name: "hatchet", color: "#9D8F6072" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    toolType: "hatchet",
    tier: 0,
    requirements: [{ skillId: "woodcutting", level: 1 }],
  },
} satisfies ItemDefinition;
