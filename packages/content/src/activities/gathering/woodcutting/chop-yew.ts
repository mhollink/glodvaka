import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopYew = {
  id: "chop-yew",
  kind: "gathering",
  name: "Chop Yew Trees",
  skillId: "woodcutting",
  durationMs: 10000,
  experiencePerAction: 14,
  requirements: [{ skillId: "woodcutting", level: 50 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "pine-log", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
