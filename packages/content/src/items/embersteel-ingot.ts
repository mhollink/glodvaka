import type { ItemDefinition } from "@glodvaka/domain";

export const embersteelIngot = {
  value: 3_660,
  id: "embersteel-ingot",
  category: "ingot",
  tier: 7,
  description:
    "A solid ingot of ember-red embersteel, the promise of future craft held in the hand. Its smouldering colour seems reluctant to leave the furnace.",
  name: "Embersteel Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#D85D39" },
} satisfies ItemDefinition;
