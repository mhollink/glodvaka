import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const chopIronwood = {
  id: "chop-ironwood",
  kind: "gathering",
  name: "Chop Ironwood Trees",
  skillId: "woodcutting",
  durationMs: 10000,
  experiencePerAction: 14,
  requirements: [{ skillId: "woodcutting", level: 60 }],
  rewards: {
    kind: "fixed",
    drops: [{ itemId: "ironwood-log", quantity: 1 }],
  },
} satisfies GatheringActivityDefinition;
