import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherAshcap = {
  id: "gather-ashcap",
  kind: "gathering",
  name: "Gather Ashcap",
  skillId: "foraging",
  durationMs: 6_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "foraging", level: 50 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "fixed",
        drops: [{ itemId: "ashcap", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
