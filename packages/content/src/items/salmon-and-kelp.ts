import type { ItemDefinition } from "@glodvaka/domain";

export const salmonAndKelp = {
  id: "salmon-and-kelp",
  name: "Salmon And Kelp",
  stackable: false,
  icon: {
    name: "fish",
    color: "#C79562",
  },
  consumable: {
    kind: "food",
    heals: 24,
  },
} satisfies ItemDefinition;
