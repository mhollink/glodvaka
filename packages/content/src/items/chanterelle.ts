import type { ItemDefinition } from "@glodvaka/domain";

export const chanterelle = {
  value: 20,
  id: "chanterelle",
  category: "mushroom",
  tier: 2,
  description:
    "A golden forest mushroom that smells faintly of damp leaves and good meals.",
  name: "Chanterelle",
  stackable: false,
  icon: { name: "mushroom", color: "#E4AE54" },
} satisfies ItemDefinition;
