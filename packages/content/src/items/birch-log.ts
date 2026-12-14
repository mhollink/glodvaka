import type { ItemDefinition } from "@glodvaka/domain";

export const birchLog = {
  value: 5,
  id: "birch-log",
  category: "log",
  tier: 1,
  description:
    "Pale birch wood, marked by the fine scars of a windswept grove.",
  name: "Birch Log",
  stackable: false,
  icon: { name: "log", color: "#D9CDB5" },
} satisfies ItemDefinition;
