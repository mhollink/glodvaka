import type { ItemDefinition } from "@glodvaka/domain";

export const mugwort = {
  value: 13,
  id: "mugwort",
  category: "herb",
  tier: 2,
  description:
    "A bitter, aromatic herb once hung beside doors to keep uneasy dreams away.",
  name: "Mugwort",
  stackable: false,
  icon: { name: "leafy-green", color: "#81966A" },
} satisfies ItemDefinition;
