import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchHerring = {
  id: "catch-herring",
  kind: "gathering",
  name: "Catch Herring",
  skillId: "fishing",
  durationMs: 12_000,
  experiencePerAction: 10,
  requirements: [{ skillId: "fishing", level: 15 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-herring", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
