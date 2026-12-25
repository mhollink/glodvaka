import type { MonsterDefinition } from "@glodvaka/domain";
import { fixedDrop, quantityRange } from "../common/loot/loot-builders";

export const skeleton = {
  id: "skeleton",
  name: "Skeleton",
  combat: {
    maxHitpoints: 12,
    attackType: "melee",
    attackIntervalMs: 4_000,
    maxHit: 2,
    accuracy: 0.45,
    defense: {
      magic: 5,
      melee: 15,
      ranged: 40,
    },
  },
  loot: {
    kind: "all",
    rewards: [
      { kind: "fixed", drops: [{ itemId: "bones", quantity: 1 }] },
      {
        kind: "conditional",
        oneIn: 20,
        success: quantityRange("arrow", 2, 4),
        failure: { kind: "nothing" },
      },
      {
        kind: "weighted",
        entries: [
          { weight: 5, reward: quantityRange("cloth-scraps", 1, 2) },
          { weight: 2, reward: fixedDrop("brass-sword") },
          { weight: 2, reward: fixedDrop("birch-shield") },
          { weight: 1, reward: fixedDrop("brass-mail-shirt") },
          { weight: 90, reward: { kind: "nothing" } },
        ],
      },
    ],
  },
} satisfies MonsterDefinition;
