import type { ItemDefinition } from "@glodvaka/domain";

export const ironwoodHandle = {
  id: "ironwood-handle",
  description: "An ironwood handle, weighty and built for unrelenting work.",
  name: "Ironwood Handle",
  stackable: false,
  icon: { name: "plank", color: "#635A50" },
} satisfies ItemDefinition;
