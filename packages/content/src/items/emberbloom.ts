import type { ItemDefinition } from "@glodvaka/domain";

export const emberbloom = {
  value: 3_050,
  id: "emberbloom",
  category: "herb",
  tier: 8,
  description:
    "A flame-coloured flower that opens where most living things would turn to ash.",
  name: "Emberbloom",
  stackable: false,
  icon: { name: "leafy-green", color: "#D77D59" },
} satisfies ItemDefinition;
