import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineEmbersteel = {
  id: "mine-embersteel",
  kind: "gathering",
  name: "Mine Embersteel Ore",
  skillId: "mining",
  durationMs: 60_000,
  experiencePerAction: 220,
  requirements: [{ skillId: "mining", level: 75 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "mining-gems",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "embersteel-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
