import type { QuestDefinition } from "@glodvaka/domain";

export const silverUnderSnow = {
  id: "silver-under-snow",
  name: "Silver Under Snow",
  description:
    "Collect a silver sample for Arne and bring it to the smith in Vintergard.",
  startNpcId: "arne",
  completionNpcId: "arne",
  requirements: [{ kind: "skill-level", skillId: "mining", level: 40 }],
  objectives: [
    {
      id: "mine",
      kind: "gather-items",
      activityId: "mine-silver",
      itemId: "silver-ore",
      quantity: 20,
      description: "Mine 20 silver ore at Silverpeak.",
      nodeId: "frosthollow-silver-mine",
    },
    {
      id: "sample",
      kind: "deliver-items",
      items: [{ itemId: "silver-ore", quantity: 5 }],
      description: "Give Halgrim 5 silver ore.",
      npcId: "halgrim",
    },
  ],
  stages: [
    {
      id: "mine",
      title: "Collect the sample",
      objectiveIds: ["mine"],
      guidance: "Mine silver at Silverpeak Mine.",
    },
    {
      id: "sample",
      title: "A smith's opinion",
      objectiveIds: ["sample"],
      guidance: "Give five silver ore to Halgrim in Vintergard.",
    },
  ],
  journal: ["Mine 20 silver ore at Silverpeak.", "Give Halgrim 5 silver ore."],
  rewards: {
    coins: 15_500,
    experience: [{ skillId: "mining", amount: 2_800 }],
  },
} satisfies QuestDefinition;
