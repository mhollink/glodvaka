import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel } from "../quest-start-requirements";
import { tutorialCompleted } from "../tutorials";

export const aStrongerHand = {
  id: "a-stronger-hand",
  name: "A Stronger Hand",
  description:
    "Help Ragnhild fulfil an order for iron pickaxes from the workers of Riverbend Quarry.",
  questPoints: QuestWeight.Minor,
  startNpcId: "ragnhild",
  completionNpcId: "ulf",
  requirements: [
    tutorialCompleted(),
    minimalSkillLevel("mining", 15),
    minimalSkillLevel("woodcutting", 15),
    minimalSkillLevel("smithing", 16),
  ],
  objectives: [
    {
      id: "pickaxes",
      kind: "produce-items",
      activityId: "smith-iron-pickaxe",
      itemId: "iron-pickaxe",
      quantity: 5,
      description: "Craft 5 iron pickaxes.",
    },
    {
      id: "order",
      kind: "deliver-items",
      items: [{ itemId: "iron-pickaxe", quantity: 4 }],
      description: "Deliver 4 iron pickaxes to Ulf.",
    },
  ],
  stages: [
    {
      id: "tools",
      title: "Tools for the Quarry",
      objectiveIds: ["pickaxes"],
      guidance:
        "Forge five iron pickaxes using iron ingots and oak handles. One is for you.",
    },
    {
      id: "delivery",
      title: "Fulfilling the Order",
      objectiveIds: ["order"],
      guidance:
        "Bring four iron pickaxes to Ulf at Riverbend Quarry. Keep the fifth for your own work.",
    },
  ],
  journal: [
    "Forge five iron pickaxes using iron ingots and oak handles. One is for you.",
    "Bring four iron pickaxes to Ulf at Riverbend Quarry. Keep the fifth for your own work.",
  ],
  rewards: {
    coins: 3_500,
    experience: [
      { skillId: "smithing", amount: 1_500 },
      { skillId: "woodworking", amount: 1_000 },
    ],
  },
} satisfies QuestDefinition;
