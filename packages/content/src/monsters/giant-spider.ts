import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const giantSpider = {
  id: "giant-spider",
  name: "Giant Spider",
  combat: {
    maxHitpoints: 9,
    attackType: "melee",
    attackIntervalMs: 3000,
    maxHit: 5,
    accuracy: 0.64,
    defense: { melee: 11, ranged: 7, magic: 4 },
  },
  loot: {
    kind: "all",
    rewards: [fixedDrop("spider-silk"), currencyRange(9, 18)],
  },
} satisfies MonsterDefinition;
