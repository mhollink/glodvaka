import type { ItemDefinition } from "@glodvaka/domain";

export const birchLog = {
  id: "birch-log",
  description:
    "Pale birch wood, marked by the fine scars of a windswept grove.",
  name: "Birch Log",
  stackable: false,
  icon: { name: "log", color: "#D9CDB5" },
} satisfies ItemDefinition;
