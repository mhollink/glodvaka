import type { QuestDefinition } from "@glodvaka/domain";

export const metalThatRemembersWinter = {
  id: "metal-that-remembers-winter",
  name: "Metal That Remembers Winter",
  description: "Prove that frostsilver can be worked using the ordinary forge.",
  startNpcId: "halgrim",
  completionNpcId: "halgrim",
  requirements: [
    { kind: "quest-status", questId: "silver-under-snow", status: "completed" },
    { kind: "skill-level", skillId: "smithing", level: 60 },
  ],
  objectives: [
    {
      id: "metal",
      kind: "produce-items",
      activityId: "melt-frostsilver-ingots",
      itemId: "frostsilver-ingot",
      quantity: 10,
      description: "Smelt 10 frostsilver ingots.",
    },
  ],
  stages: [
    {
      id: "metal",
      title: "Work the cold metal",
      objectiveIds: ["metal"],
      guidance:
        "Mine frostsilver at Winterdeep Mine or obtain it elsewhere, then smelt ten ingots at a forge. Smithing level 60 is required.",
    },
  ],
  journal: ["Smelt 10 frostsilver ingots."],
  rewards: {
    coins: 35_000,
    experience: [{ skillId: "smithing", amount: 7_500 }],
  },
} satisfies QuestDefinition;
