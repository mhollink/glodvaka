import type { ItemDefinition } from "@glodvaka/domain";

export const salmonAndKelp = {
  id: "salmon-and-kelp",
  description:
    "Fresh salmon paired with sea greens, a meal born of the western waters.",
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
