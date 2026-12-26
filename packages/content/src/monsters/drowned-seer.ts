import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const drownedSeer = {
  id: "drowned-seer",
  name: "Drowned Seer",
  combat: {
    maxHitpoints: 74,
    attackType: "magic",
    attackIntervalMs: 4000,
    maxHit: 15,
    accuracy: 0.77,
    defense: { melee: -16, ranged: 27, magic: 70 },
  },
  loot: {
    kind: "all",
    rewards: [
      {
        kind: "quest-item",
        itemId: "waterlogged-runestone",
        oneIn: 20,
        requirements: [
          {
            kind: "quest-status",
            questId: "beneath-the-tide",
            status: "active",
          },
          {
            kind: "quest-stage",
            questId: "beneath-the-tide",
            stageId: "breaking-the-tide",
          },
        ],
      },
      {
        kind: "quest-item",
        itemId: "waterlogged-runestone",
        oneIn: 20,
        requirements: [
          {
            kind: "quest-status",
            questId: "beneath-the-tide",
            status: "active",
          },
          {
            kind: "quest-stage",
            questId: "beneath-the-tide",
            stageId: "comparing-runes",
          },
        ],
      },
      currencyRange(42, 85),
      {
        kind: "conditional",
        oneIn: 256,
        success: fixedDrop("drowned-amulet"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 3,
        success: fixedDrop("rune-fragment"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
