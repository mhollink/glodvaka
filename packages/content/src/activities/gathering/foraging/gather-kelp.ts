import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherKelp = {
  id: "gather-kelp",
  kind: "gathering",
  name: "Gather Kelp",
  skillId: "foraging",
  durationMs: 6_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "foraging", level: 45 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "fixed",
        drops: [{ itemId: "kelp", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
