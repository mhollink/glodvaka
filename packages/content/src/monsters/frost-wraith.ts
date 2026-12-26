import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const frostWraith = {
  id: "frost-wraith",
  name: "Frost Wraith",
  combat: {
    maxHitpoints: 86,
    attackType: "magic",
    attackIntervalMs: 4000,
    maxHit: 17,
    accuracy: 0.8,
    defense: { melee: -17, ranged: 29, magic: 75 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(50, 100),
      {
        kind: "conditional",
        oneIn: 256,
        success: fixedDrop("frostbound-ring"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("rune-fragment"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
