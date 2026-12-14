import type { ItemDefinition } from "@glodvaka/domain";

export const birchPlank = {
  value: 8,
  id: "birch-plank",
  category: "plank",
  tier: 1,
  description: "Smooth birch boards with a clean, light grain.",
  name: "Birch Plank",
  stackable: false,
  icon: { name: "plank", color: "#E2D6BF" },
} satisfies ItemDefinition;
