import type { ItemDefinition } from "@glodvaka/domain";

export const spiderSilk = {
  value: 30,
  id: "spider-silk",
  category: "monster-drop",
  description:
    "Fine, resilient threads, spun with a patience no mortal weaver could match.",
  name: "Spider Silk",
  stackable: true,
  icon: { name: "cloth", color: "#D6D0C5" },
} satisfies ItemDefinition;
