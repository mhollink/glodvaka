import type { ItemDefinition } from "@glodvaka/domain";

export const steelIngot = {
  value: 95,
  id: "steel-ingot",
  category: "ingot",
  tier: 3,
  description:
    "A solid ingot of well-tempered steel, the promise of future craft held in the hand. It has the cool, clean sheen of a careful smelt.",
  name: "Steel Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#8997A6" },
} satisfies ItemDefinition;
