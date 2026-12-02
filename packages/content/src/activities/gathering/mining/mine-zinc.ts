import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineZinc = {
  id: "mine-zinc",
  kind: "gathering",
  name: "Mine Zinc Ore",
  skillId: "mining",
  durationMs: 10_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "mining", level: 1 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "mining-gems",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "zinc-ore", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
