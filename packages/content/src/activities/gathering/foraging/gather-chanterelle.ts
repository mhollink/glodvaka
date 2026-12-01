import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherChanterelle = {
  id: "gather-chanterelle",
  kind: "gathering",
  name: "Gather Chanterelle",
  skillId: "foraging",
  durationMs: 6_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "foraging", level: 15 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "fixed",
        drops: [{ itemId: "chanterelle", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
