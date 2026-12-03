import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const fireJotunn = {
  id: "fire-jotunn",
  name: "Fire Jötunn",
  combat: {
    maxHitpoints: 126,
    attackType: "melee",
    attackIntervalMs: 5000,
    maxHit: 28,
    accuracy: 0.95,
    defense: { melee: 114, ranged: 76, magic: 38 },
  },
  loot: {
    kind: "all",
    rewards: [
      fixedDrop("bones"),
      currencyRange(87, 175),
      {
        kind: "conditional",
        oneIn: 8,
        success: fixedDrop("embersteel-ingot"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 256,
        success: fixedDrop("embersteel-pickaxe"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
