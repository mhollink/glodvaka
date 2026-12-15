import type { ItemDefinition } from "@glodvaka/domain";

export const runicCore = {
  value: 12_000,
  id: "runic-core",
  category: "artifact",
  description:
    "A dense, rune-marked heart of stone, humming softly with a forgotten craft.",
  name: "Runic Core",
  stackable: true,
  icon: { name: "rune", color: "#799EAE" },
} satisfies ItemDefinition;
