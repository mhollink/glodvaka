import type { ItemDefinition } from "@glodvaka/domain";

export const cowhide = {
  value: 8,
  id: "cowhide",
  category: "monster-drop",
  description:
    "A broad, sturdy hide, useful long after its owner has left the pasture.",
  name: "Cowhide",
  stackable: false,
  icon: { name: "hide", color: "#C49B72" },
} satisfies ItemDefinition;
