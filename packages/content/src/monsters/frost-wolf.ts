import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const frostWolf = {
  id: "frost-wolf",
  name: "Frost Wolf",
  combat: {
    maxHitpoints: 43,
    attackType: "melee",
    attackIntervalMs: 3000,
    maxHit: 10,
    accuracy: 0.71,
    defense: { melee: 14, ranged: 9, magic: 5 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      fixedDrop("wolf-pelt"),
      currencyRange(27, 55),
      {
        kind: "conditional",
        oneIn: 4,
        success: fixedDrop("wolf-fang"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
