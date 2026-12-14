import type { ItemDefinition } from "@glodvaka/domain";

export const oakPlank = {
  value: 15,
  id: "oak-plank",
  category: "plank",
  tier: 2,
  description:
    "Solid oak boards, dependable foundations for any careful craftsman.",
  name: "Oak Plank",
  stackable: false,
  icon: { name: "plank", color: "#BF976B" },
} satisfies ItemDefinition;
