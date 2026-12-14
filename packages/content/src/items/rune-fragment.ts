import type { ItemDefinition } from "@glodvaka/domain";

export const runeFragment = {
  value: 25,
  id: "rune-fragment",
  category: "artifact",
  description:
    "A broken rune-stone splinter whose faded markings still resist easy reading.",
  name: "Rune Fragment",
  stackable: true,
  icon: { name: "rune", color: "#9D9BD8" },
} satisfies ItemDefinition;
