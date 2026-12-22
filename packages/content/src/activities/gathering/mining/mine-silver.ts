import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineSilverOre = {
  id: "mine-silver",
  kind: "gathering",
  name: "Mine Silver Ore",
  skillId: "mining",
  durationMs: 30_000,
  experiencePerAction: 48,
  requirements: [{ skillId: "mining", level: 40 }],
  requiredTool: "pickaxe",
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "conditional",
        oneIn: 100,
        success: { kind: "table", tableId: "mining-gems" },
        failure: { kind: "nothing" },
      },
      {
        kind: "fixed",
        drops: [{ itemId: "silver-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
