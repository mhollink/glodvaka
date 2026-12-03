import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherMorel = {
  id: "gather-morel",
  kind: "gathering",
  name: "Gather Morel",
  skillId: "foraging",
  durationMs: 14_000,
  experiencePerAction: 20,
  requirements: [{ skillId: "foraging", level: 35 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "morel", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
