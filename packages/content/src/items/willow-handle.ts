import type { ItemDefinition } from "@glodvaka/domain";

export const willowHandle = {
  id: "willow-handle",
  description:
    "A willow handle, yielding just enough to rest easily in the palm.",
  name: "Willow Handle",
  stackable: false,
  icon: { name: "plank", color: "#98AC72" },
} satisfies ItemDefinition;
