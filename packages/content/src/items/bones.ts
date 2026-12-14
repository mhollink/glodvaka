import type { ItemDefinition } from "@glodvaka/domain";

export const bones = {
  value: 2,
  id: "bones",
  category: "monster-drop",
  name: "Bones",
  description:
    "Old bones picked clean by time, with more stories than their owners can tell.",
  stackable: true,
  icon: { name: "bone", color: "#D9D5C9" },
} satisfies ItemDefinition;
