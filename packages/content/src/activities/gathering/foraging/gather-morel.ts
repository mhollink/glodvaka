import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherMorel = {
  id: "gather-morel",
  kind: "gathering",
  name: "Gather Morel",
  skillId: "foraging",
  durationMs: 6_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "foraging", level: 35 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "fixed",
        drops: [{ itemId: "morel", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
