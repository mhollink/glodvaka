import type { ItemDefinition } from "@glodvaka/domain";

export const brassAxe = {
  id: "brass-axe",
  name: "Brass Hatchet",
  description: "A woodcutting tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#D5AC70" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    requirements: [{ skillId: "woodcutting", level: 1 }],
  },
} satisfies ItemDefinition;
