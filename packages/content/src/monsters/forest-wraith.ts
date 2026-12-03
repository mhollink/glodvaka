import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const forestWraith = {
  id: "forest-wraith",
  name: "Forest Wraith",
  combat: {
    maxHitpoints: 71,
    attackType: "magic",
    attackIntervalMs: 4000,
    maxHit: 14,
    accuracy: 0.76,
    defense: { melee: -16, ranged: 26, magic: 68 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(40, 80),
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("rune-fragment"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("silversteel-hatchet"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
