import type { ItemDefinition } from "@glodvaka/domain";

export const inscribedBarrowShard = {
  id: "inscribed-barrow-shard",
  name: "Inscribed Barrow Shard",
  category: "artifact",
  description:
    "A stone splinter with two mirrored markings, unlike the usual rune fragments.",
  stackable: false,
  icon: { name: "rune", color: "#B7A58B" },
} satisfies ItemDefinition;
