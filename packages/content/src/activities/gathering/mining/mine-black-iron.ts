import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineBlackIron = {
  id: "mine-black-iron",
  kind: "gathering",
  name: "Mine Black Iron Ore",
  skillId: "mining",
  durationMs: 40_000,
  experiencePerAction: 50,
  requirements: [{ skillId: "mining", level: 50 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "mining-gems",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "black-iron-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
