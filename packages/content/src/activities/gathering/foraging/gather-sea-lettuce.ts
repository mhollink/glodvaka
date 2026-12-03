import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherSeaLettuce = {
  id: "gather-sea-lettuce",
  kind: "gathering",
  name: "Gather Sea Lettuce",
  skillId: "foraging",
  durationMs: 8_000,
  experiencePerAction: 6,
  requirements: [{ skillId: "foraging", level: 10 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "sea-lettuce", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
