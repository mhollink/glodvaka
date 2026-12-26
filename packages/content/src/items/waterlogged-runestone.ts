import type { ItemDefinition } from "@glodvaka/domain";

export const waterloggedRunestone = {
  id: "waterlogged-runestone",
  name: "Waterlogged Runestone",
  category: "artifact",
  description:
    "A dark stone recovered from a drowned seer. Brine fills its grooves, yet several of the carved marks resemble those found in the ancient barrows.",
  stackable: false,
  icon: { name: "rune", color: "#689C9D" },
} satisfies ItemDefinition;
