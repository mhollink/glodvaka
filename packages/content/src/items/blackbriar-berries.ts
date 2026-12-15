import type { ItemDefinition } from "@glodvaka/domain";

export const blackbriarBerries = {
  value: 150,
  id: "blackbriar-berries",
  category: "berry",
  tier: 4,
  description:
    "Dark, thorn-guarded berries, tart on the tongue and stubborn to harvest.",
  name: "Blackbriar Berries",
  stackable: false,
  icon: { name: "berries", color: "#514362" },
} satisfies ItemDefinition;
