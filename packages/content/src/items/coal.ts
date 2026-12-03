import type { ItemDefinition } from "@glodvaka/domain";

export const coal = {
  id: "coal",
  description:
    "Black fuel dug from the earth, waiting to wake a sleeping forge.",
  name: "Coal",
  stackable: false,
  icon: { name: "ore", color: "#36383D" },
} satisfies ItemDefinition;
