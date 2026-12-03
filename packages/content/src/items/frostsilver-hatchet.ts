import type { ItemDefinition } from "@glodvaka/domain";

export const frostsilverHatchet = {
  id: "frostsilver-hatchet",
  name: "Frostsilver Hatchet",
  description: "A woodcutting tool. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#A8D9EE" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    requirements: [{ skillId: "woodcutting", level: 60 }],
  },
} satisfies ItemDefinition;
