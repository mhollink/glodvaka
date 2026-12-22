import type { ItemDefinition } from "@glodvaka/domain";

export const brassAxe = {
  value: 80,
  id: "brass-axe",
  category: "tool",
  description:
    "A work-worn warm golden brass axe, equally at home among branches and old timber. Its brass head glints beneath the dust of honest work.",
  name: "Brass Hatchet",
  stackable: false,
  icon: { name: "hatchet", color: "#D5AC70" },

  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    toolType: "hatchet",
    tier: 1,
    requirements: [{ skillId: "woodcutting", level: 1 }],
  },
} satisfies ItemDefinition;
