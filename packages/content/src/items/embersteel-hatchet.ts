import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelHatchet = {
  id: "embersteel-hatchet",
  name: "Embersteel Hatchet",
  description: "A woodcutting tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#D85D39" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    requirements: [{ skillId: "woodcutting", level: 75 }],
  },
} satisfies ItemDefinition;
