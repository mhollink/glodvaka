import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherCloudberries = {
  id: "gather-cloudberries",
  kind: "gathering",
  name: "Gather Cloudberries",
  skillId: "foraging",
  durationMs: 12_000,
  experiencePerAction: 11,
  requirements: [{ skillId: "foraging", level: 25 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "cloudberries", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
