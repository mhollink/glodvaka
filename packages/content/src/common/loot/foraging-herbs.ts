import type { LootTableDefinition } from "@glodvaka/domain";
import { fixedDrop } from "./loot-builders";

export const foragingHerbs = {
  id: "foraging-herbs",
  kind: "conditional",
  oneIn: 10,
  success: {
    kind: "weighted",
    entries: [
      { weight: 350, reward: fixedDrop("yarrow") },
      { weight: 250, reward: fixedDrop("mugwort") },
      { weight: 150, reward: fixedDrop("valerian") },
      { weight: 100, reward: fixedDrop("silverleaf") },
      { weight: 75, reward: fixedDrop("moonwort") },
      { weight: 40, reward: fixedDrop("spiritroot") },
      { weight: 25, reward: fixedDrop("hrimleaf") },
      { weight: 10, reward: fixedDrop("emberbloom") },
    ],
  },
  failure: { kind: "nothing" },
} satisfies LootTableDefinition;
