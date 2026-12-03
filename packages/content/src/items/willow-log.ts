import type { ItemDefinition } from "@glodvaka/domain";

export const willowLog = {
  id: "willow-log",
  description: "Supple willow timber from the damp ground beside quiet water.",
  name: "Willow Log",
  stackable: false,
  icon: { name: "log", color: "#98AC72" },
} satisfies ItemDefinition;
