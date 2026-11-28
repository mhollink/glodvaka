import type { ItemDefinition } from "@runemark/domain";

export const runeFragment = {
  id: "rune-fragment",
  name: "Rune Fragment",
  stackable: true,
  icon: { name: "rune", color: "#9D9BD8" },
} satisfies ItemDefinition;
