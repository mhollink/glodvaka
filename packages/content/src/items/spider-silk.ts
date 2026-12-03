import type { ItemDefinition } from "@glodvaka/domain";

export const spiderSilk = {
  id: "spider-silk",
  description:
    "Fine, resilient threads, spun with a patience no mortal weaver could match.",
  name: "Spider Silk",
  stackable: true,
  icon: { name: "cloth", color: "#D6D0C5" },
} satisfies ItemDefinition;
