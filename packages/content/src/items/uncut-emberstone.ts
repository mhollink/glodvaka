import type { ItemDefinition } from "@glodvaka/domain";

export const uncutEmberstone = {
  value: 900,
  id: "uncut-emberstone",
  category: "gem",
  tier: 8,
  description:
    "A rough gem glowing faintly within, as if a live coal slept at its heart.",
  name: "Uncut Emberstone",
  stackable: false,
  icon: { name: "uncut", color: "#E88B50" },
} satisfies ItemDefinition;
