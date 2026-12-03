import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherBilberries = {
  id: "gather-bilberries",
  kind: "gathering",
  name: "Gather Bilberries",
  skillId: "foraging",
  durationMs: 8_000,
  experiencePerAction: 4,
  requirements: [{ skillId: "foraging", level: 1 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "bilberries", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
