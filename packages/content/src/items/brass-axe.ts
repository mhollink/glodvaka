import type { ItemDefinition } from "@glodvaka/domain";

export const brassAxe = {
  id: "brass-axe",
  name: "Brass Axe",
  stackable: false,
  icon: { name: "hatchet", color: "#D5AC70" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    requirements: [
      { skillId: "attack", level: 1 },
      { skillId: "woodcutting", level: 1 },
    ],
  },
} satisfies ItemDefinition;
