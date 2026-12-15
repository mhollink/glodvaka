import type { ItemDefinition } from "@glodvaka/domain";

export const scorchedCitadelSeal = {
  id: "scorched-citadel-seal",
  name: "Scorched Citadel Seal",
  category: "artifact",
  description: "A blackened seal carrying a partially preserved oath-mark.",
  stackable: false,
  icon: { name: "rune", color: "#B7A58B" },
} satisfies ItemDefinition;
