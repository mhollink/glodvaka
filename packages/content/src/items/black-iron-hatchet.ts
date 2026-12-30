import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronHatchet = {
  value: 2_930,
  id: "black-iron-hatchet",
  category: "tool",
  name: "Black Iron Hatchet",
  description:
    "A compact hatchet with a smoke-dark black iron head, made for long days among the trees.",
  stackable: false,
  icon: { name: "hatchet", color: "#4D515C" },
  equipment: {
    kind: "tool",
    slot: "hatchet",
    skillId: "woodcutting",
    tier: 5,
    requirements: [{ skillId: "woodcutting", level: 50 }],
  },
} satisfies ItemDefinition;
