import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherChanterelle = {
  id: "gather-chanterelle",
  kind: "gathering",
  name: "Gather Chanterelle",
  skillId: "foraging",
  durationMs: 12_000,
  experiencePerAction: 10,
  requirements: [{ skillId: "foraging", level: 15 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "chanterelle", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
