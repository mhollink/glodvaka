import type { ItemDefinition } from "@glodvaka/domain";

export const uncutEmberstone = {
  id: "uncut-emberstone",
  description:
    "A rough gem glowing faintly within, as if a live coal slept at its heart.",
  name: "Uncut Emberstone",
  stackable: false,
  icon: { name: "uncut", color: "#E88B50" },
} satisfies ItemDefinition;
