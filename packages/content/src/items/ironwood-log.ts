import type { ItemDefinition } from "@glodvaka/domain";

export const ironwoodLog = {
  value: 488,
  id: "ironwood-log",
  category: "log",
  tier: 6,
  description: "Hard, dense ironwood, so heavy it seems kin to the mountain.",
  name: "Ironwood Log",
  stackable: false,
  icon: { name: "log", color: "#635A50" },
} satisfies ItemDefinition;
