import type { ItemDefinition } from "@glodvaka/domain";

export const rawFlounder = {
  id: "raw-flounder",
  description:
    "A flat-bodied coastal fish, a master of hiding against the seabed.",
  name: "Raw Flounder",
  stackable: false,
  icon: { name: "fish", color: "#C0AF91" },
} satisfies ItemDefinition;
