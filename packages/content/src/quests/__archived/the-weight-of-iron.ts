import type { QuestDefinition } from "@glodvaka/domain";

export const theWeightOfIron = {
  id: "the-weight-of-iron",
  name: "The Weight of Iron",
  description:
    "Learn the difference between mining ore and working it into usable metal.",
  startNpcId: "sten",
  completionNpcId: "sten",
  requirements: [
    { kind: "skill-level", skillId: "mining", level: 15 },
    { kind: "skill-level", skillId: "smithing", level: 15 },
  ],
  objectives: [
    {
      id: "ore",
      kind: "gather-items",
      activityId: "mine-iron",
      itemId: "iron-ore",
      quantity: 30,
      description: "Mine 30 iron ore.",
    },
    {
      id: "ingots",
      kind: "produce-items",
      activityId: "melt-iron-ingots",
      itemId: "iron-ingot",
      quantity: 20,
      description: "Smelt 20 iron ingots.",
    },
  ],
  stages: [
    {
      id: "ore",
      title: "From the mountain",
      objectiveIds: ["ore"],
      guidance: "Mine iron ore at an iron deposit.",
    },
    {
      id: "ingots",
      title: "At the forge",
      objectiveIds: ["ingots"],
      guidance: "Smelt iron ingots at a forge; Smithing level 15 is required.",
    },
  ],
  journal: ["Mine 30 iron ore.", "Smelt 20 iron ingots."],
  rewards: {
    coins: 5_000,
    experience: [
      { skillId: "mining", amount: 1_800 },
      { skillId: "smithing", amount: 1_800 },
    ],
  },
} satisfies QuestDefinition;
