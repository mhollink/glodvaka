import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverHatchet = {
  value: 7_330,
  id: "frostsilver-hatchet",
  category: "tool",
  name: "Frostsilver Hatchet",
  description:
    "A compact hatchet with a ice-bright frostsilver head, made for long days among the trees.",
  stackable: false,
  icon: { name: "hatchet", color: "#A8D9EE" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    toolType: "hatchet",
    tier: 6,
    requirements: [{ skillId: "woodcutting", level: 60 }],
  },
} satisfies ItemDefinition;
