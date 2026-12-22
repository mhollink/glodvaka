import type { QuestDefinition } from "@glodvaka/domain";

export const aMealFromTheAsh = {
  id: "a-meal-from-the-ash",
  name: "A Meal from the Ash",
  description:
    "Find edible ingredients from the harsh landscape and supply Reykdal's hearth.",
  startNpcId: "signy",
  completionNpcId: "signy",
  requirements: [{ kind: "skill-level", skillId: "foraging", level: 50 }],
  objectives: [
    {
      id: "ashcap",
      kind: "gather-items",
      activityId: "gather-ashcap",
      itemId: "ashcap",
      quantity: 20,
      description: "Gather 20 ashcap mushrooms.",
      nodeId: "ashenfields-cinderbloom-hollow",
    },
    {
      id: "meal",
      kind: "deliver-items",
      items: [
        { itemId: "ashcap", quantity: 20 },
        { itemId: "cooked-pork", quantity: 20 },
      ],
      description: "Deliver 20 ashcaps and 20 cooked pork.",
    },
  ],
  stages: [
    {
      id: "ashcap",
      title: "Gather in the hollow",
      objectiveIds: ["ashcap"],
      guidance: "Gather ashcap mushrooms at Cinderbloom Hollow.",
    },
    {
      id: "meal",
      title: "Feed the hearth",
      objectiveIds: ["meal"],
      guidance: "Bring the mushrooms and cooked pork to Signy.",
    },
  ],
  journal: [
    "Gather 20 ashcap mushrooms.",
    "Deliver 20 ashcaps and 20 cooked pork.",
  ],
  rewards: {
    coins: 47_500,
    experience: [
      { skillId: "foraging", amount: 7_000 },
      { skillId: "cooking", amount: 4_500 },
    ],
  },
} satisfies QuestDefinition;
