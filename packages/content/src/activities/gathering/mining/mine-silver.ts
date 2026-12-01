import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineSilverOre = {
  id: "mine-silver",
  kind: "gathering",
  name: "Mine Silver Ore",
  skillId: "mining",
  durationMs: 40_000,
  experiencePerAction: 50,
  requirements: [{ skillId: "mining", level: 40 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "mining-gems",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "silver-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
