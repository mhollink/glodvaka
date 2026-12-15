import type { ItemDefinition } from "@glodvaka/domain";

export const rawEldorm = {
  value: 1_725,
  id: "raw-eldorm",
  category: "raw-fish",
  tier: 7,
  description:
    "An elusive Eldorm, its scales carrying the colours of banked embers.",
  name: "Raw Eldorm",
  stackable: false,
  icon: { name: "fish", color: "#C24C36" },
} satisfies ItemDefinition;
