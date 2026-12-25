import type { MonsterDefinition } from "@glodvaka/domain";
import { currencyRange, fixedDrop } from "../common/loot/loot-builders";

export const raiderCaptain = {
  id: "raider-captain",
  name: "Raider Captain",
  combat: {
    maxHitpoints: 43,
    attackType: "melee",
    attackIntervalMs: 3500,
    maxHit: 10,
    accuracy: 0.71,
    defense: { melee: 51, ranged: 37, magic: -9 },
  },
  loot: {
    kind: "all",
    rewards: [
      {
        kind: "quest-item",
        itemId: "raider-cargo-manifest",
        oneIn: 5,
        requirements: [
          {
            kind: "quest-status",
            questId: "the-gathering-storm",
            status: "active",
          },
          {
            kind: "quest-stage",
            questId: "the-gathering-storm",
            stageId: "manifest",
          },
        ],
      },
      fixedDrop("bones"),
      currencyRange(27, 55),
      {
        kind: "conditional",
        oneIn: 128,
        success: fixedDrop("raiders-ring"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 12,
        success: fixedDrop("iron-ingot"),
        failure: { kind: "nothing" },
      },
      {
        kind: "conditional",
        oneIn: 64,
        success: fixedDrop("steel-hatchet"),
        failure: { kind: "nothing" },
      },
    ],
  },
} satisfies MonsterDefinition;
