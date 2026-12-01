import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherDulse = {
  id: "gather-dulse",
  kind: "gathering",
  name: "Gather Dulse",
  skillId: "foraging",
  durationMs: 6_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "foraging", level: 25 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "fixed",
        drops: [{ itemId: "dulse", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
