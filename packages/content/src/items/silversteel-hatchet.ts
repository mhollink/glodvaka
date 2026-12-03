import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelHatchet = {
  id: "silversteel-hatchet",
  name: "Silversteel Hatchet",
  description: "A woodcutting tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#D3DCEB" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    requirements: [{ skillId: "woodcutting", level: 40 }],
  },
} satisfies ItemDefinition;
