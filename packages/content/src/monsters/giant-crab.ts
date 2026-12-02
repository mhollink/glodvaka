import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const giantCrab = {
  id: "giant-crab",
  name: "Giant Crab",
  combat: {
    maxHitpoints: 15,
    attackType: "melee",
    attackIntervalMs: 3500,
    maxHit: 5,
    accuracy: 0.64,
    defense: { melee: 42, ranged: 30, magic: -8 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(11, 22),
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("sea-lettuce"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
