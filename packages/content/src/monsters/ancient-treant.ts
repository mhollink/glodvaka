import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const ancientTreant = {
  id: "ancient-treant",
  name: "Ancient Treant",
  combat: {
    maxHitpoints: 108,
    attackType: "melee",
    attackIntervalMs: 5000,
    maxHit: 22,
    accuracy: 0.86,
    defense: { melee: 110, ranged: 84, magic: -20 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("ironwood-log"),
      currencyRange(65, 130),
      {
        kind: "conditional",
        oneIn: 4,
        success: fixedDrop("elderwood-log"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
