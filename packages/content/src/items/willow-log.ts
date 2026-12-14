import type { ItemDefinition } from "@glodvaka/domain";

export const willowLog = {
  value: 18,
  id: "willow-log",
  category: "log",
  tier: 3,
  description: "Supple willow timber from the damp ground beside quiet water.",
  name: "Willow Log",
  stackable: false,
  icon: { name: "log", color: "#98AC72" },
} satisfies ItemDefinition;
