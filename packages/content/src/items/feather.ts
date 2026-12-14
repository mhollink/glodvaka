import type { ItemDefinition } from "@glodvaka/domain";

export const feather = {
  value: 2,
  id: "feather",
  category: "monster-drop",
  description:
    "A light feather, proof that even the smallest creature leaves something behind.",
  name: "Feather",
  stackable: true,
  icon: { name: "feather", color: "#E2DFD1" },
} satisfies ItemDefinition;
