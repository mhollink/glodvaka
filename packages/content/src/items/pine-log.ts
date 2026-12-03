import type { ItemDefinition } from "@glodvaka/domain";

export const pineLog = {
  id: "pine-log",
  description:
    "Resinous pine timber, light in hand and fragrant with forest air.",
  name: "Pine Log",
  stackable: false,
  icon: { name: "log", color: "#D3AB74" },
} satisfies ItemDefinition;
