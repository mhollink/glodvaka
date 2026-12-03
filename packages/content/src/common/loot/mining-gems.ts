import type { LootTableDefinition } from "@glodvaka/domain";
import { fixedDrop } from "./loot-builders";

export const miningGems = {
  id: "mining-gems",
  kind: "weighted",
  entries: [
    { weight: 350, reward: fixedDrop("uncut-garnet") },
    { weight: 250, reward: fixedDrop("uncut-jasper") },
    { weight: 150, reward: fixedDrop("uncut-sapphire") },
    { weight: 100, reward: fixedDrop("uncut-ruby") },
    { weight: 75, reward: fixedDrop("uncut-emerald") },
    { weight: 40, reward: fixedDrop("uncut-amethyst") },
    { weight: 25, reward: fixedDrop("uncut-hrimstone") },
    { weight: 10, reward: fixedDrop("uncut-emberstone") },
  ],
} satisfies LootTableDefinition;
