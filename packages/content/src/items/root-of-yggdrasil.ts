import type { ItemDefinition } from "@glodvaka/domain";

export const rootOfYggdrasil = {
  value: 1_500,
  id: "root-of-yggdrasil",
  category: "artifact",
  description:
    "A rare root said to have touched the World Tree, carrying a faint pulse of life.",
  name: "Root of Yggdrasil",
  stackable: true,
  icon: { name: "sprout", color: "#B89562" },
} satisfies ItemDefinition;
