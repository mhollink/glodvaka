import type { QuestDefinition } from "@glodvaka/domain";

export const aFishermansTale = {
  id: "a-fishermans-tale",
  name: "A Fisherman's Tale",
  description: "Discover a dependable source of food in the Elden River.",
  startNpcId: "leif",
  completionNpcId: "leif",
  requirements: [{ kind: "skill-level", skillId: "cooking", level: 5 }],
  objectives: [
    {
      id: "catch",
      kind: "gather-items",
      activityId: "catch-bream",
      itemId: "raw-bream",
      quantity: 20,
      description: "Catch 20 bream.",
      nodeId: "goldvale-elden-river",
    },
    {
      id: "cook",
      kind: "produce-items",
      activityId: "cook-bream",
      itemId: "cooked-bream",
      quantity: 20,
      description: "Cook 20 bream.",
    },
  ],
  stages: [
    {
      id: "catch",
      title: "Cast a line",
      objectiveIds: ["catch"],
      guidance: "Fish for bream at the Elden River.",
    },
    {
      id: "cook",
      title: "A meal for the road",
      objectiveIds: ["cook"],
      guidance:
        "Cook the bream at a hearth. Train Cooking to level 5 if needed.",
    },
  ],
  journal: ["Catch 20 bream.", "Cook 20 bream."],
  rewards: {
    coins: 1_000,
    experience: [
      { skillId: "fishing", amount: 270 },
      { skillId: "cooking", amount: 300 },
    ],
    items: [{ itemId: "bread", quantity: 10 }],
  },
} satisfies QuestDefinition;
