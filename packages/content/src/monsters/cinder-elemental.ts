import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const cinderElemental = {
  id: "cinder-elemental",
  name: "Cinder Elemental",
  combat: {
    maxHitpoints: 77,
    attackType: "magic",
    attackIntervalMs: 4000,
    maxHit: 18,
    accuracy: 0.81,
    defense: { melee: 35, ranged: 12, magic: 100 },
  },
  loot: {
    kind: "all",
    rewards: [
      currencyRange(52, 105),
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("coal"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 10,
        success: fixedDrop("embersteel-ore"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
