import type { ItemDefinition } from "@glodvaka/domain";

export const trollHide = {
  id: "troll-hide",
  category: "monster-drop",
  description: "A thick, knotted hide, rough as bark and nearly as stubborn.",
  name: "Troll Hide",
  stackable: true,
  icon: { name: "hide", color: "#7C8A62" },
} satisfies ItemDefinition;
