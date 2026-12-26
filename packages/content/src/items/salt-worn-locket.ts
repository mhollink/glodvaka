import type { ItemDefinition } from "@glodvaka/domain";

export const saltWornLocket = {
  id: "salt-worn-locket",
  name: "Salt-worn Locket",
  category: "artifact",
  description:
    "A small locket dulled by the sea, with a scratched engraving of two intertwined waves. Its broken clasp once held a necklace chain.",
  stackable: false,
  icon: { name: "amulet", color: "#A6AAB0" },
} satisfies ItemDefinition;
