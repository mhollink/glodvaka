import type { ItemDefinition } from "@glodvaka/domain";

export const coal = {
  id: "coal",
  name: "Coal",
  stackable: false,
  icon: { name: "ore", color: "#36383D" },
} satisfies ItemDefinition;
