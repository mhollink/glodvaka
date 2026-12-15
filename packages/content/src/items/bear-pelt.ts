import type { ItemDefinition } from "@glodvaka/domain";

export const bearPelt = {
  value: 65,
  id: "bear-pelt",
  category: "monster-drop",
  description:
    "Thick, coarse fur that still seems to hold the warmth of the beast.",
  name: "Bear Pelt",
  stackable: false,
  icon: { name: "hide", color: "#9B7159" },
} satisfies ItemDefinition;
