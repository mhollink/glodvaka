import type { ItemDefinition } from "@glodvaka/domain";

export const bilberries = {
  id: "bilberries",
  name: "Bilberries",
  stackable: false,
  icon: { name: "berries", color: "#8291D2" },
  consumable: {
    kind: "food",
    heals: 1,
  },
} satisfies ItemDefinition;
