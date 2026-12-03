import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelHatchet = {
  id: "silversteel-hatchet",
  name: "Silversteel Hatchet",
  description:
    "A compact hatchet with a pale silversteel head, made for long days among the trees. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#D3DCEB" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    tier: 4,
    requirements: [{ skillId: "woodcutting", level: 40 }],
  },
} satisfies ItemDefinition;
