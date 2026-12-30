import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelHatchet = {
  value: 18_305,
  id: "embersteel-hatchet",
  category: "tool",
  name: "Embersteel Hatchet",
  description:
    "A compact hatchet with a ember-red embersteel head, made for long days among the trees.",
  stackable: false,
  icon: { name: "hatchet", color: "#D85D39" },
  equipment: {
    kind: "tool",
    slot: "hatchet",
    skillId: "woodcutting",
    tier: 7,
    requirements: [{ skillId: "woodcutting", level: 75 }],
  },
} satisfies ItemDefinition;
