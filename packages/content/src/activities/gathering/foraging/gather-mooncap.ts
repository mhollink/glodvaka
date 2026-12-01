import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherMooncap = {
  id: "gather-mooncap",
  kind: "gathering",
  name: "Gather Mooncap",
  skillId: "foraging",
  durationMs: 6_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "foraging", level: 60 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "fixed",
        drops: [{ itemId: "mooncap", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
