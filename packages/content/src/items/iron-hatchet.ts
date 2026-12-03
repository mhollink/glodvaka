import type { ItemDefinition } from "@glodvaka/domain";

export const ironHatchet = {
  id: "iron-hatchet",
  name: "Iron Hatchet",
  description: "A woodcutting tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#AAB8CA" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    requirements: [{ skillId: "woodcutting", level: 15 }],
  },
} satisfies ItemDefinition;
