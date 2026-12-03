import type { ItemDefinition } from "@glodvaka/domain";

export const steelHatchet = {
  id: "steel-hatchet",
  name: "Steel Hatchet",
  description:
    "A compact hatchet with a well-tempered steel head, made for long days among the trees. Speed bonuses are not yet active.",
  stackable: false,
  icon: { name: "hatchet", color: "#8997A6" },
  equipment: {
    kind: "tool",
    slot: "tool",
    skillId: "woodcutting",
    tier: 3,
    requirements: [{ skillId: "woodcutting", level: 30 }],
  },
} satisfies ItemDefinition;
