import type { MonsterDefinition } from "@glodvaka/domain";
import {
  currencyRange,
  fixedDrop,
  quantityRange,
} from "../common/loot/loot-builders";

export const zombie = {
  id: "zombie",
  name: "Zombie",
  combat: {
    maxHitpoints: 25,
    attackType: "melee",
    attackIntervalMs: 6_000,
    maxHit: 5,
    accuracy: 0.45,
    defense: {
      magic: 10,
      melee: 25,
      ranged: 25,
    },
  },
  loot: {
    kind: "all",
    rewards: [
      { kind: "fixed", drops: [{ itemId: "bones", quantity: 1 }] },
      currencyRange(3, 8),
      {
        kind: "conditional",
        oneIn: 5,
        success: quantityRange("cloth-scraps", 3, 8),
        failure: { kind: "nothing" },
      },
      {
        kind: "weighted",
        entries: [
          { weight: 4, reward: fixedDrop("brass-sword") },
          { weight: 4, reward: fixedDrop("brass-helmet") },
          { weight: 6, reward: fixedDrop("leather-boots") },
          { weight: 2, reward: fixedDrop("brass-mail-shirt") },
          { weight: 1, reward: fixedDrop("brass-mail-leggings") },
          { weight: 110, reward: { kind: "nothing" } },
        ],
      },
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("uncut-jasper"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
