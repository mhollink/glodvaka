import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const catchFlounder = {
  id: "catch-flounder",
  kind: "gathering",
  name: "Catch Flounder",
  skillId: "fishing",
  durationMs: 10_000,
  experiencePerAction: 5,
  requirements: [{ skillId: "fishing", level: 1 }],
  requiredTool: "fishing-rod",
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "raw-flounder", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
