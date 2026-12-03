import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverHatchet = {
  id: "frostsilver-hatchet",
  name: "Frostsilver Hatchet",
  description:
    "A compact hatchet with a ice-bright frostsilver head, made for long days among the trees. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#A8D9EE" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    tier: 6,
    requirements: [{ skillId: "woodcutting", level: 60 }],
  },
} satisfies ItemDefinition;
