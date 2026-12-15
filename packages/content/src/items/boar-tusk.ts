import type { ItemDefinition } from "@glodvaka/domain";

export const boarTusk = {
  value: 65,
  id: "boar-tusk",
  category: "monster-drop",
  description:
    "A wickedly curved tusk, polished by roots, stone, and ill-advised challengers.",
  name: "Boar Tusk",
  stackable: false,
  icon: { name: "fang", color: "#DCC9A8" },
} satisfies ItemDefinition;
