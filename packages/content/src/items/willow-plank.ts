import type { ItemDefinition } from "@glodvaka/domain";

export const willowPlank = {
  value: 27,
  id: "willow-plank",
  category: "plank",
  tier: 3,
  description:
    "Flexible willow boards, shaped with care from water-loving wood.",
  name: "Willow Plank",
  stackable: false,
  icon: { name: "plank", color: "#98AC72" },
} satisfies ItemDefinition;
