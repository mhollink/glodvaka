import type { ItemDefinition } from "@glodvaka/domain";

export const blackIronHatchet = {
  id: "black-iron-hatchet",
  name: "Black Iron Hatchet",
  description:
    "A compact hatchet with a smoke-dark black iron head, made for long days among the trees. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#4D515C" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    tier: 5,
    requirements: [{ skillId: "woodcutting", level: 50 }],
  },
} satisfies ItemDefinition;
