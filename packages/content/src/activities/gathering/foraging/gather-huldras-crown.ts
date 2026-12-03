import type { GatheringActivityDefinition } from "@glodvaka/domain";

export const gatherHuldrasCrown = {
  id: "gather-huldras-crown",
  kind: "gathering",
  name: "Gather Huldra's Crown",
  skillId: "foraging",
  durationMs: 45_000,
  experiencePerAction: 165,
  requirements: [{ skillId: "foraging", level: 75 }],
  rewards: {
    kind: "all",
    rewards: [
      {
        kind: "table",
        tableId: "foraging-herbs",
      },
      {
        kind: "fixed",
        drops: [{ itemId: "huldras-crown", quantity: 1 }],
      },
    ],
  },
} satisfies GatheringActivityDefinition;
