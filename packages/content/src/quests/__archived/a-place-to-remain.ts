import type { QuestDefinition } from "@glodvaka/domain";

export const aPlaceToRemain = {
  id: "a-place-to-remain",
  name: "A Place to Remain",
  description:
    "Supply the frontier settlement and learn why its inhabitants stayed.",
  startNpcId: "svanhild",
  completionNpcId: "svanhild",
  objectives: [
    {
      id: "stores",
      kind: "deliver-items",
      items: [
        { itemId: "cooked-beef", quantity: 40 },
        { itemId: "oak-plank", quantity: 30 },
      ],
      description: "Deliver 40 cooked beef and 30 oak planks.",
    },
  ],
  stages: [
    {
      id: "stores",
      title: "Supplies for Redfen",
      objectiveIds: ["stores"],
      guidance:
        "Source food and oak planks, then deliver them to Svanhild in Redfen.",
    },
  ],
  journal: ["Deliver 40 cooked beef and 30 oak planks."],
  rewards: {
    coins: 16_500,
    experience: [
      { skillId: "cooking", amount: 3_750 },
      { skillId: "woodworking", amount: 3_750 },
    ],
  },
} satisfies QuestDefinition;
