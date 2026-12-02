import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherWheat = {
  id: "gather-wheat",
  kind: "gathering",
  name: "Gather Wheat",
  skillId: "foraging",
  durationMs: 6_000,
  experiencePerAction: 3,
  requirements: [{ skillId: "foraging", level: 1 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "fixed",
        drops: [{ itemId: "wheat", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
