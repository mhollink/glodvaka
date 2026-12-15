import type { ItemDefinition } from "@glodvaka/domain";

export const elderwoodPlank = {
  value: 1_830,
  id: "elderwood-plank",
  category: "plank",
  tier: 7,
  description:
    "Elderwood boards with patterns that seem almost deliberately drawn.",
  name: "Elderwood Plank",
  stackable: false,
  icon: { name: "plank", color: "#A995C2" },
} satisfies ItemDefinition;
