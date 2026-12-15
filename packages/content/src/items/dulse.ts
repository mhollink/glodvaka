import type { ItemDefinition } from "@glodvaka/domain";

export const dulse = {
  value: 23,
  id: "dulse",
  category: "seaweed",
  tier: 2,
  description:
    "Deep-red seaweed pulled from the tides, salty enough to recall the open sea.",
  name: "Dulse",
  stackable: false,
  icon: { name: "mushroom", color: "#A85768" },
} satisfies ItemDefinition;
