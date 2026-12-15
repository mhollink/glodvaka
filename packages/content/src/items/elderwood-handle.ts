import type { ItemDefinition } from "@glodvaka/domain";

export const elderwoodHandle = {
  value: 2_440,
  id: "elderwood-handle",
  category: "handle",
  tier: 7,
  description: "An elderwood handle, polished until its strange grain gleams.",
  name: "Elderwood Handle",
  stackable: false,
  icon: { name: "plank", color: "#A995C2" },
} satisfies ItemDefinition;
