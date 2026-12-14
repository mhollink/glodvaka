import type { ItemDefinition } from "@glodvaka/domain";

export const uncutHrimstone = {
  value: 600,
  id: "uncut-hrimstone",
  category: "gem",
  tier: 7,
  description:
    "A pale blue stone whose icy gleam recalls a Frosthollow morning.",
  name: "Uncut Hrimstone",
  stackable: false,
  icon: { name: "uncut", color: "#9CDAE8" },
} satisfies ItemDefinition;
