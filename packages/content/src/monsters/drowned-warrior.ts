import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const drownedWarrior = {
  id: "drowned-warrior",
  name: "Drowned Warrior",
  combat: {
    maxHitpoints: 56,
    attackType: "melee",
    attackIntervalMs: 3500,
    maxHit: 12,
    accuracy: 0.74,
    defense: { melee: 55, ranged: 40, magic: -10 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(35, 70),
      {
        kind: "conditional",
        oneIn: 4,
        success: fixedDrop("rune-fragment"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
