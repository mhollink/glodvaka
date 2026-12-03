import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherDulse = {
  id: "gather-dulse",
  kind: "gathering",
  name: "Gather Dulse",
  skillId: "foraging",
  durationMs: 12_000,
  experiencePerAction: 13,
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
        drops: [{ itemId: "dulse", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
