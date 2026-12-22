import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchSalmon = {
  id: "catch-salmon",
  kind: "gathering",
  name: "Catch Salmon",
  skillId: "fishing",
  durationMs: 25_000,
  experiencePerAction: 40,
  requirements: [{ skillId: "fishing", level: 40 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-salmon", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
