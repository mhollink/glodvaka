import type { ItemDefinition } from "@glodvaka/domain";

export const clothScraps = {
  value: 4,
  id: "cloth-scraps",
  category: "monster-drop",
  description:
    "Frayed lengths of fabric, too small for a cloak but too useful to discard.",
  name: "Cloth Scraps",
  stackable: true,
  icon: { name: "cloth", color: "#B8A99A" },
} satisfies ItemDefinition;
