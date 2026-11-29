import type { ItemDefinition } from "@runemark/domain";

export const brassAxe = {
  id: "brass-axe",
  name: "Brass Axe",
  stackable: false,
  icon: { name: "axe", color: "#D5AC70" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
  },
} satisfies ItemDefinition;
