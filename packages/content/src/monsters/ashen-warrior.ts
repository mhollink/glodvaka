import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const ashenWarrior = {
  id: "ashen-warrior",
  name: "Ashen Warrior",
  combat: {
    maxHitpoints: 83,
    attackType: "melee",
    attackIntervalMs: 3500,
    maxHit: 19,
    accuracy: 0.83,
    defense: { melee: 67, ranged: 49, magic: -12 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(57, 115),
      {
        kind: "conditional",
        oneIn: 8,
        success: fixedDrop("embersteel-ore"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
