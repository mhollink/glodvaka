import type { ItemDefinition } from "@glodvaka/domain";

export const corruptedHeart = {
  id: "corrupted-heart",
  name: "Corrupted Heart",
  category: "artifact",
  description:
    "A heart from the twisted wilds, marked by a faint pulse of violet light even after the creature has fallen.",
  stackable: false,
  icon: { name: "heart", color: "#9955C6" },
} satisfies ItemDefinition;
