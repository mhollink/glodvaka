import type { ItemDefinition } from "@glodvaka/domain";

export const ironwoodHandle = {
  value: 976,
  id: "ironwood-handle",
  category: "handle",
  tier: 6,
  description: "An ironwood handle, weighty and built for unrelenting work.",
  name: "Ironwood Handle",
  stackable: false,
  icon: { name: "plank", color: "#635A50" },
} satisfies ItemDefinition;
