import type { ItemDefinition } from "@glodvaka/domain";

export const chanterelle = {
  id: "chanterelle",
  description:
    "A golden forest mushroom that smells faintly of damp leaves and good meals.",
  name: "Chanterelle",
  stackable: false,
  icon: { name: "mushroom", color: "#E4AE54" },
} satisfies ItemDefinition;
