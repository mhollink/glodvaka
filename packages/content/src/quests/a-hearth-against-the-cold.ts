import type { QuestDefinition } from "@glodvaka/domain";

export const aHearthAgainstTheCold = {
  id: "a-hearth-against-the-cold",
  name: "A Hearth Against the Cold",
  description:
    "Prepare warm supplies for miners returning from the northern hills.",
  startNpcId: "ylva",
  completionNpcId: "ylva",
  objectives: [
    {
      id: "provisions",
      kind: "deliver-items",
      items: [
        { itemId: "cloudberries", quantity: 30 },
        { itemId: "cooked-bear-meat", quantity: 20 },
      ],
      description: "Deliver 30 cloudberries and 20 cooked bear meat.",
    },
  ],
  stages: [
    {
      id: "provisions",
      title: "A winter meal",
      objectiveIds: ["provisions"],
      guidance:
        "Cloudberries grow in Rimewood Forest. Prepare bear meat at a hearth or use existing supplies.",
    },
  ],
  journal: ["Deliver 30 cloudberries and 20 cooked bear meat."],
  rewards: {
    coins: 2400,
    experience: [
      { skillId: "cooking", amount: 800 },
      { skillId: "foraging", amount: 600 },
    ],
  },
} satisfies QuestDefinition;
