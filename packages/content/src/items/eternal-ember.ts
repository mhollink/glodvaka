import type { ItemDefinition } from "@glodvaka/domain";

export const eternalEmber = {
  id: "eternal-ember",
  category: "artifact",
  description:
    "A coal that refuses to cool, as though some distant hearth still feeds it.",
  name: "Eternal Ember",
  stackable: true,
  icon: { name: "gem", color: "#F28B45" },
} satisfies ItemDefinition;
