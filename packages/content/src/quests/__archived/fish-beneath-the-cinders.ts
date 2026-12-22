import type { QuestDefinition } from "@glodvaka/domain";

export const fishBeneathTheCinders = {
  id: "fish-beneath-the-cinders",
  name: "Fish Beneath the Cinders",
  description: "Learn how life persists in the Smouldering Pools.",
  startNpcId: "grim",
  completionNpcId: "grim",
  requirements: [
    { kind: "skill-level", skillId: "fishing", level: 75 },
    { kind: "skill-level", skillId: "cooking", level: 75 },
  ],
  objectives: [
    {
      id: "fish",
      kind: "gather-items",
      activityId: "catch-eldorm",
      itemId: "raw-eldorm",
      quantity: 15,
      description: "Catch 15 eldorm.",
      nodeId: "ashenfields-smouldering-pool",
    },
    {
      id: "cook",
      kind: "produce-items",
      activityId: "cook-eldorm",
      itemId: "cooked-eldorm",
      quantity: 10,
      description: "Cook 10 eldorm.",
    },
  ],
  stages: [
    {
      id: "fish",
      title: "Fish the pools",
      objectiveIds: ["fish"],
      guidance: "Catch eldorm at the Smouldering Pools.",
    },
    {
      id: "cook",
      title: "Prepare the catch",
      objectiveIds: ["cook"],
      guidance: "Cook eldorm at a hearth; Cooking level 75 is required.",
    },
  ],
  journal: ["Catch 15 eldorm.", "Cook 10 eldorm."],
  rewards: {
    coins: 75_000,
    experience: [
      { skillId: "fishing", amount: 12_600 },
      { skillId: "cooking", amount: 9_000 },
    ],
  },
} satisfies QuestDefinition;
