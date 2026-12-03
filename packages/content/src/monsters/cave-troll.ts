import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const caveTroll = {
  id: "cave-troll",
  name: "Cave Troll",
  combat: {
    maxHitpoints: 70,
    attackType: "melee",
    attackIntervalMs: 4500,
    maxHit: 12,
    accuracy: 0.74,
    defense: { melee: 60, ranged: 35, magic: 0 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      fixedDrop("troll-hide"),
      currencyRange(35, 70),
      {
        kind: "conditional",
        oneIn: 5,
        success: fixedDrop("black-iron-ore"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("black-iron-pickaxe"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
