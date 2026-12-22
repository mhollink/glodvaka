import type { ItemDefinition } from "@glodvaka/domain";

export const silversteelHatchet = {
  value: 1_180,
  id: "silversteel-hatchet",
  category: "tool",
  name: "Silversteel Hatchet",
  description:
    "A compact hatchet with a pale silversteel head, made for long days among the trees.",
  stackable: false,
  icon: { name: "hatchet", color: "#D3DCEB" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    toolType: "hatchet",
    tier: 4,
    requirements: [{ skillId: "woodcutting", level: 40 }],
  },
} satisfies ItemDefinition;
