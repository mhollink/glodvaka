import type { ItemDefinition } from "@glodvaka/domain";

export const bearClaw = {
  value: 100,
  id: "bear-claw",
  category: "monster-drop",
  description:
    "A heavy, curved claw that tells its own story of close encounters.",
  name: "Bear Claw",
  stackable: true,
  icon: { name: "claw", color: "#BCA58D" },
} satisfies ItemDefinition;
