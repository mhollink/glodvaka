import type { QuestDefinition } from "@glodvaka/domain";

export const thePriceOfAPassage = {
  id: "the-price-of-a-passage",
  name: "The Price of a Passage",
  description:
    "Help the merchant check the quality of inland timber and metal.",
  startNpcId: "arnulf",
  completionNpcId: "arnulf",
  objectives: [
    {
      id: "cargo",
      kind: "deliver-items",
      items: [
        { itemId: "oak-plank", quantity: 20 },
        { itemId: "iron-ingot", quantity: 20 },
      ],
      description: "Deliver 20 oak planks and 20 iron ingots.",
    },
  ],
  stages: [
    {
      id: "cargo",
      title: "Inland cargo",
      objectiveIds: ["cargo"],
      guidance:
        "Source oak planks and iron ingots, then deliver them to Arnulf in Ravnvik.",
    },
  ],
  journal: ["Deliver 20 oak planks and 20 iron ingots."],
  rewards: {
    coins: 6_200,
    experience: [
      { skillId: "woodworking", amount: 1_500 },
      { skillId: "smithing", amount: 1_500 },
    ],
  },
} satisfies QuestDefinition;
