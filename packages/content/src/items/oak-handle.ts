import type { ItemDefinition } from "@glodvaka/domain";

export const oakHandle = {
  value: 20,
  id: "oak-handle",
  category: "handle",
  tier: 2,
  description: "A seasoned oak handle, made for tools that endure hard use.",
  name: "Oak Handle",
  stackable: false,
  icon: { name: "plank", color: "#BF976B" },
} satisfies ItemDefinition;
