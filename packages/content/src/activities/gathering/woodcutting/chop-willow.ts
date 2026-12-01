import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopWillow = {
  id: "chop-willow",
  kind: "gathering",
  name: "Chop Willow Trees",
  skillId: "woodcutting",
  durationMs: 10000,
  experiencePerAction: 14,
  requirements: [{ skillId: "woodcutting", level: 30 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "willow-log", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
