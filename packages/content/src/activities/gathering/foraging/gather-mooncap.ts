import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherMooncap = {
  id: "gather-mooncap",
  kind: "gathering",
  name: "Gather Mooncap",
  skillId: "foraging",
  durationMs: 30_000,
  experiencePerAction: 80,
  requirements: [{ skillId: "foraging", level: 60 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "mooncap", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
