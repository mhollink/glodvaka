import type { ItemDefinition } from "@glodvaka/domain";

export const wolfPelt = {
  value: 16,
  id: "wolf-pelt",
  category: "monster-drop",
  description:
    "Grey fur fit for northern nights, still bristling with the wild.",
  name: "Wolf Pelt",
  stackable: false,
  icon: { name: "hide", color: "#B09A80" },
} satisfies ItemDefinition;
