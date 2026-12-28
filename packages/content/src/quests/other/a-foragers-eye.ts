import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel } from "../quest-start-requirements";
import { tutorialCompleted } from "../tutorials";

export const aForagersEye = {
  id: "a-foragers-eye",
  name: "A Forager's Eye",
  description: "Help Linn compare the mushrooms that grow in Mossveil Woods.",
  questPoints: QuestWeight.Minor,
  startNpcId: "linn",
  completionNpcId: "linn",
  requirements: [tutorialCompleted(), minimalSkillLevel("foraging", 35)],
  objectives: [
    {
      id: "chanterelles",
      kind: "gather-items",
      activityId: "gather-chanterelle",
      itemId: "chanterelle",
      quantity: 25,
      nodeId: "eldermoor-mossveil-woods",
      description: "Gather 25 chanterelles at Mossveil Woods.",
    },
    {
      id: "morels",
      kind: "gather-items",
      activityId: "gather-morel",
      itemId: "morel",
      quantity: 20,
      nodeId: "eldermoor-mossveil-woods",
      description: "Gather 20 morels at Mossveil Woods.",
    },
    {
      id: "samples",
      kind: "deliver-items",
      items: [
        { itemId: "chanterelle", quantity: 10 },
        { itemId: "morel", quantity: 10 },
      ],
      description: "Deliver 10 chanterelles and 10 morels to Linn.",
    },
  ],
  stages: [
    {
      id: "undergrowth",
      title: "Among the Undergrowth",
      objectiveIds: ["chanterelles", "morels"],
      guidance:
        "Gather twenty-five chanterelles and twenty morels in Mossveil Woods.",
    },
    {
      id: "harvest",
      title: "Comparing the Harvest",
      objectiveIds: ["samples"],
      guidance:
        "Bring ten chanterelles and ten morels to Linn at Mossveil Woods. Keep the remainder for cooking.",
    },
  ],
  journal: [
    "Gather twenty-five chanterelles and twenty morels in Mossveil Woods.",
    "Bring ten chanterelles and ten morels to Linn at Mossveil Woods. Keep the remainder for cooking.",
  ],
  rewards: {
    coins: 8_000,
    experience: [{ skillId: "foraging", amount: 4_000 }],
  },
} satisfies QuestDefinition;
