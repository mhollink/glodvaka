import type { ItemDefinition } from "@glodvaka/domain";

export const fragmentOfABurialRune = {
  id: "fragment-of-a-burial-rune",
  name: "Fragment of a Burial Rune",
  category: "artifact",
  description:
    "A broken sliver of carved stone from a draugr's barrow. Its markings have faded in a way that neither age nor ordinary weathering explains.",
  stackable: false,
  icon: { name: "rune", color: "#C2B49A" },
} satisfies ItemDefinition;
