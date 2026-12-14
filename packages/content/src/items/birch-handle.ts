import type { ItemDefinition } from "@glodvaka/domain";

export const birchHandle = {
  value: 10,
  id: "birch-handle",
  category: "handle",
  tier: 1,
  description: "A supple birch handle, neatly shaped for a balanced swing.",
  name: "Birch Handle",
  stackable: false,
  icon: { name: "plank", color: "#E2D6BF" },
} satisfies ItemDefinition;
