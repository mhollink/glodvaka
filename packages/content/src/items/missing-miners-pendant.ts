import type { ItemDefinition } from "@glodvaka/domain";

export const missingMinersPendant = {
  id: "missing-miners-pendant",
  name: "Missing Miner's Pendant",
  category: "artifact",
  description: "A dented brass token scored with an unfamiliar survey mark.",
  stackable: false,
  icon: { name: "rune", color: "#B7A58B" },
} satisfies ItemDefinition;
