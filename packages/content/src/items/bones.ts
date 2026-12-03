import type { ItemDefinition } from "@glodvaka/domain";

export const bones = {
  id: "bones",
  name: "Bones",
  description:
    "Old bones picked clean by time, with more stories than their owners can tell.",
  stackable: true,
  icon: { name: "bone", color: "#D9D5C9" },
} satisfies ItemDefinition;
