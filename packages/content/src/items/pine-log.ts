import type { ItemDefinition } from "@glodvaka/domain";

export const pineLog = {
  value: 30,
  id: "pine-log",
  category: "log",
  tier: 4,
  description:
    "Resinous pine timber, light in hand and fragrant with forest air.",
  name: "Pine Log",
  stackable: false,
  icon: { name: "log", color: "#D3AB74" },
} satisfies ItemDefinition;
