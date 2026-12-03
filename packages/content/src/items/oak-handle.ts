import type { ItemDefinition } from "@glodvaka/domain";

export const oakHandle = {
  id: "oak-handle",
  description: "A seasoned oak handle, made for tools that endure hard use.",
  name: "Oak Handle",
  stackable: false,
  icon: { name: "plank", color: "#BF976B" },
} satisfies ItemDefinition;
