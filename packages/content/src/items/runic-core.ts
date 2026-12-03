import type { ItemDefinition } from "@glodvaka/domain";

export const runicCore = {
  id: "runic-core",
  description:
    "A dense, rune-marked heart of stone, humming softly with a forgotten craft.",
  name: "Runic Core",
  stackable: true,
  icon: { name: "rune", color: "#799EAE" },
} satisfies ItemDefinition;
