import type { ItemDefinition } from "@glodvaka/domain";

export const pineHandle = {
  value: 156,
  id: "pine-handle",
  category: "handle",
  tier: 4,
  description: "A smooth pine handle with a comfortable, familiar grip.",
  name: "Pine Handle",
  stackable: false,
  icon: { name: "plank", color: "#D3AB74" },
} satisfies ItemDefinition;
