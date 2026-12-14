import type { ItemDefinition } from "@glodvaka/domain";

export const yewHandle = {
  value: 100,
  id: "yew-handle",
  category: "handle",
  tier: 5,
  description: "A resilient yew handle, smooth as river stone after shaping.",
  name: "Yew Handle",
  stackable: false,
  icon: { name: "plank", color: "#A46145" },
} satisfies ItemDefinition;
