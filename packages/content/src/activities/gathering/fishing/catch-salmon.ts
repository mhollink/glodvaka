import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchSalmon = {
  id: "catch-salmon",
  kind: "gathering",
  name: "Catch Salmon",
  skillId: "fishing",
  durationMs: 15_000,
  experiencePerAction: 23,
  requirements: [{ skillId: "fishing", level: 40 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-salmon", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
