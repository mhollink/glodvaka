import type { ItemDefinition } from "@glodvaka/domain";

export const ironIngot = {
  value: 18,
  id: "iron-ingot",
  category: "ingot",
  tier: 2,
  description:
    "A solid ingot of dark forged iron, the promise of future craft held in the hand. A smith can already imagine the sparks rising from it.",
  name: "Iron Ingot",
  stackable: false,
  icon: { name: "ingot", color: "#AAB8CA" },
} satisfies ItemDefinition;
