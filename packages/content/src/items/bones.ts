import type { ItemDefinition } from "@glodvaka/domain";

export const bones = {
  id: "bones",
  name: "Bones",
  description: "Remains gathered from defeated creatures.",
  stackable: true,
  icon: { name: "bone", color: "#D9D5C9" },
} satisfies ItemDefinition;
