import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const mineCoal = {
  id: "mine-coal",
  kind: "gathering",
  name: "Mine Coal",
  skillId: "mining",
  durationMs: 20_000,
  experiencePerAction: 24,
  requirements: [{ skillId: "mining", level: 30 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "mining-gems",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "coal", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
