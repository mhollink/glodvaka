import type { ItemDefinition } from "@glodvaka/domain";

export const blackbriarBerries = {
  id: "blackbriar-berries",
  description:
    "Dark, thorn-guarded berries, tart on the tongue and stubborn to harvest.",
  name: "Blackbriar Berries",
  stackable: false,
  icon: { name: "berries", color: "#514362" },
} satisfies ItemDefinition;
