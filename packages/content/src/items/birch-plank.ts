import type { ItemDefinition } from "@glodvaka/domain";

export const birchPlank = {
  id: "birch-plank",
  description: "Smooth birch boards with a clean, light grain.",
  name: "Birch Plank",
  stackable: false,
  icon: { name: "plank", color: "#E2D6BF" },
} satisfies ItemDefinition;
