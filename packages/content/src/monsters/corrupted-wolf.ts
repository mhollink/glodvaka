import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const corruptedWolf = {
  id: "corrupted-wolf",
  name: "Corrupted Wolf",
  combat: {
    maxHitpoints: 49,
    attackType: "melee",
    attackIntervalMs: 3000,
    maxHit: 12,
    accuracy: 0.73,
    defense: { melee: 15, ranged: 10, magic: 5 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      fixedDrop("wolf-pelt"),
      currencyRange(32, 65),
      {
        kind: "conditional",
        oneIn: 4,
        success: fixedDrop("wolf-fang"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
