import type { ItemDefinition } from "@glodvaka/domain";

export const outlawDispatch = {
  id: "outlaw-dispatch",
  name: "Sealed Outlaw Dispatch",
  category: "artifact",
  description: "A folded scrap of writing bound with a weathered coastal seal.",
  stackable: false,
  icon: { name: "rune", color: "#B7A58B" },
} satisfies ItemDefinition;
