import type { ItemDefinition } from "@glodvaka/domain";

export const coal = {
  value: 20,
  id: "coal",
  category: "ore",
  tier: 3,
  description:
    "Black fuel dug from the earth, waiting to wake a sleeping forge.",
  name: "Coal",
  stackable: false,
  icon: { name: "ore", color: "#36383D" },
} satisfies ItemDefinition;
