import type { ItemDefinition } from "@glodvaka/domain";

export const cowhide = {
  id: "cowhide",
  description:
    "A broad, sturdy hide, useful long after its owner has left the pasture.",
  name: "Cowhide",
  stackable: false,
  icon: { name: "hide", color: "#C49B72" },
} satisfies ItemDefinition;
