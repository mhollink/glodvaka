import type { QuestDefinition } from "@glodvaka/domain";

export const grainOfTheMountain = {
  id: "grain-of-the-mountain",
  name: "Grain of the Mountain",
  description:
    "Gather ironwood samples and prepare them for a comparison of timber quality.",
  startNpcId: "svala",
  completionNpcId: "svala",
  requirements: [
    { kind: "skill-level", skillId: "woodcutting", level: 60 },
    { kind: "skill-level", skillId: "woodworking", level: 60 },
  ],
  objectives: [
    {
      id: "timber",
      kind: "gather-items",
      activityId: "chop-ironwood",
      itemId: "ironwood-log",
      quantity: 20,
      description: "Cut 20 ironwood logs.",
      nodeId: "ironridge-ironwood-grove",
    },
    {
      id: "planks",
      kind: "produce-items",
      activityId: "craft-ironwood-plank",
      itemId: "ironwood-plank",
      quantity: 10,
      description: "Saw 10 ironwood planks.",
    },
  ],
  stages: [
    {
      id: "timber",
      title: "Cut ironwood",
      objectiveIds: ["timber"],
      guidance: "Gather ironwood where it grows.",
    },
    {
      id: "planks",
      title: "Work the grain",
      objectiveIds: ["planks"],
      guidance:
        "Make ironwood planks at a sawmill. Woodworking level 60 is required.",
    },
  ],
  journal: ["Cut 20 ironwood logs.", "Saw 10 ironwood planks."],
  rewards: {
    coins: 35_000,
    experience: [
      { skillId: "woodcutting", amount: 5_500 },
      { skillId: "woodworking", amount: 5_750 },
    ],
  },
} satisfies QuestDefinition;
