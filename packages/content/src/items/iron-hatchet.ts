import type { ItemDefinition } from "@glodvaka/domain";

export const ironHatchet = {
  id: "iron-hatchet",
  name: "Iron Hatchet",
  description:
    "A compact hatchet with a dark forged iron head, made for long days among the trees. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#AAB8CA" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    tier: 2,
    requirements: [{ skillId: "woodcutting", level: 15 }],
  },
} satisfies ItemDefinition;
