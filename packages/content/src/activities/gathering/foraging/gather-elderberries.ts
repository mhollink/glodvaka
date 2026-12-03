import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherElderberries = {
  id: "gather-elderberries",
  kind: "gathering",
  name: "Gather Elderberries",
  skillId: "foraging",
  durationMs: 8_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "foraging", level: 5 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "elderberries", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
