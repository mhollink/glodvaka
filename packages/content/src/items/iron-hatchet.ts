import type { ItemDefinition } from "@glodvaka/domain";

export const ironHatchet = {
  value: 205,
  id: "iron-hatchet",
  category: "tool",
  name: "Iron Hatchet",
  description:
    "A compact hatchet with a dark forged iron head, made for long days among the trees.",
  stackable: false,
  icon: { name: "hatchet", color: "#AAB8CA" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    toolType: "hatchet",
    tier: 2,
    requirements: [{ skillId: "woodcutting", level: 15 }],
  },
} satisfies ItemDefinition;
