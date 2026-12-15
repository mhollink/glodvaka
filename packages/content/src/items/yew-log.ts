import type { ItemDefinition } from "@glodvaka/domain";

export const yewLog = {
  value: 195,
  id: "yew-log",
  category: "log",
  tier: 5,
  description: "Dense yew timber with reddish heartwood and a long memory.",
  name: "Yew Log",
  stackable: false,
  icon: { name: "log", color: "#A46145" },
} satisfies ItemDefinition;
