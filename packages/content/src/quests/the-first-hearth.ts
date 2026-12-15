import type { QuestDefinition } from "@glodvaka/domain";

export const theFirstHearth = {
  id: "the-first-hearth",
  name: "The First Hearth",
  description:
    "Help Astrid prepare food for the inhabitants and travellers of Eldenvik.",
  startNpcId: "astrid",
  completionNpcId: "astrid",
  objectives: [
    {
      id: "deliver-bread",
      kind: "deliver-items",
      description: "Bring 30 loaves of bread to Astrid.",
      items: [{ itemId: "bread", quantity: 30 }],
    },
  ],
  stages: [
    {
      id: "feed-the-hearth",
      title: "Feed the hearth",
      objectiveIds: ["deliver-bread"],
      guidance:
        "Gather wheat at Sunfield Farm, mill flour in Sunmead and bake bread in Eldenvik. " +
        "Bread requires Cooking level 3, so you may need to mill some extra flour first.",
    },
  ],
  journal: ["Bring 30 bread to Astrid in Eldenvik."],
  rewards: {
    coins: 1_400,
    experience: [{ skillId: "cooking", amount: 375 }],
  },
} satisfies QuestDefinition;
