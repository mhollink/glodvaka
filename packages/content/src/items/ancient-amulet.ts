import type { ItemDefinition } from "@runemark/domain";

export const ancientAmulet = {
  id: "ancient-amulet",
  name: "Ancient Amulet",
  stackable: false,
  icon: {
    name: "amulet",
    color: "#D6BD76",
  },
} satisfies ItemDefinition;
