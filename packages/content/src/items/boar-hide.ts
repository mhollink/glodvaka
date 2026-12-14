import type { ItemDefinition } from "@glodvaka/domain";

export const boarHide = {
  value: 24,
  id: "boar-hide",
  category: "monster-drop",
  description:
    "A tough, bristled hide, scarred by a lifetime spent pushing through thickets.",
  name: "Boar Hide",
  stackable: false,
  icon: { name: "hide", color: "#B09A80" },
} satisfies ItemDefinition;
