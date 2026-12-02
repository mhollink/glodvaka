import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const raiderArcher = {
  id: "raider-archer",
  name: "Raider Archer",
  combat: {
    maxHitpoints: 32,
    attackType: "ranged",
    attackIntervalMs: 3000,
    maxHit: 8,
    accuracy: 0.68,
    defense: { melee: 13, ranged: 9, magic: 4 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(21, 42),
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("arrow-shaft"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
