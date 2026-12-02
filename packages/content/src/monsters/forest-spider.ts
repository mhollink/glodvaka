import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const forestSpider = {
  id: "forest-spider",
  name: "Forest Spider",
  combat: {
    maxHitpoints: 3,
    attackType: "melee",
    attackIntervalMs: 3000,
    maxHit: 3,
    accuracy: 0.62,
    defense: { melee: 10, ranged: 7, magic: 3 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(4, 8),
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("spider-silk"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
