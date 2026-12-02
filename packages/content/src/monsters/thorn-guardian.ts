import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const thornGuardian = {
  id: "thorn-guardian",
  name: "Thorn Guardian",
  combat: {
    maxHitpoints: 101,
    attackType: "ranged",
    attackIntervalMs: 5000,
    maxHit: 18,
    accuracy: 0.82,
    defense: { melee: 102, ranged: 78, magic: -18 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(55, 110),
      {
        kind: "conditional",
        oneIn: 8,
        success: fixedDrop("elderwood-log"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 6,
        success: fixedDrop("mooncap"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
