import type { ItemDefinition } from "@glodvaka/domain";

export const mooncap = {
  value: 780,
  id: "mooncap",
  category: "mushroom",
  tier: 6,
  description:
    "A pale mushroom that seems almost luminous beneath the forest canopy.",
  name: "Mooncap",
  stackable: false,
  icon: { name: "mushroom", color: "#BEC6E2" },
} satisfies ItemDefinition;
