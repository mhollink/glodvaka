import type { ItemDefinition } from "@glodvaka/domain";

export const ironwoodPlank = {
  id: "ironwood-plank",
  description:
    "Ironwood planks, stubborn even beneath a skilled carpenter's blade.",
  name: "Ironwood Plank",
  stackable: false,
  icon: { name: "plank", color: "#635A50" },
} satisfies ItemDefinition;
