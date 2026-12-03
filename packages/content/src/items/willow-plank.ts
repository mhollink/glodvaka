import type { ItemDefinition } from "@glodvaka/domain";

export const willowPlank = {
  id: "willow-plank",
  description:
    "Flexible willow boards, shaped with care from water-loving wood.",
  name: "Willow Plank",
  stackable: false,
  icon: { name: "plank", color: "#98AC72" },
} satisfies ItemDefinition;
