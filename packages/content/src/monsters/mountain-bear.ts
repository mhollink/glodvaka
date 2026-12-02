import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const mountainBear = {
  id: "mountain-bear",
  name: "Mountain Bear",
  combat: {
    maxHitpoints: 32,
    attackType: "melee",
    attackIntervalMs: 3000,
    maxHit: 9,
    accuracy: 0.69,
    defense: { melee: 13, ranged: 9, magic: 4 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      fixedDrop("raw-bear-meat", 2),
      fixedDrop("bear-pelt"),
      currencyRange(22, 45),
      {
        kind: "conditional",
        oneIn: 10,
        success: fixedDrop("bear-claw"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
