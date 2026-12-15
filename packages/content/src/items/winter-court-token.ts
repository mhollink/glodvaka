import type { ItemDefinition } from "@glodvaka/domain";

export const winterCourtToken = {
  id: "winter-court-token",
  name: "Winter Court Token",
  category: "artifact",
  description:
    "A small tarnished token marked with a crown and an unreadable inscription.",
  stackable: false,
  icon: { name: "rune", color: "#B7A58B" },
} satisfies ItemDefinition;
