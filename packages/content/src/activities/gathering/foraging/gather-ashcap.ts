import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherAshcap = {
  id: "gather-ashcap",
  kind: "gathering",
  name: "Gather Ashcap",
  skillId: "foraging",
  durationMs: 20_000,
  experiencePerAction: 40,
  requirements: [{ skillId: "foraging", level: 50 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "ashcap", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
