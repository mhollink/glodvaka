import type { ItemDefinition } from "@glodvaka/domain";

export const wheat = {
  id: "wheat",
  name: "Wheat",
  stackable: false,
  icon: { name: "wheat", color: "#D9B76A" },
} satisfies ItemDefinition;
