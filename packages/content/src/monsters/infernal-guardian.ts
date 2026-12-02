import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const infernalGuardian = {
  id: "infernal-guardian",
  name: "Infernal Guardian",
  combat: {
    maxHitpoints: 121,
    attackType: "magic",
    attackIntervalMs: 4000,
    maxHit: 32,
    accuracy: 0.95,
    defense: { melee: 50, ranged: 16, magic: 140 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(100, 200),
      {
        kind: "conditional",
        oneIn: 512,
        success: fixedDrop("infernal-cuirass"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 6,
        success: fixedDrop("embersteel-ingot"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
