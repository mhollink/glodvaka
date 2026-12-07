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
      description: "Bring 30 bread to Astrid.",
      items: [{ itemId: "bread", quantity: 30 }],
    },
  ],
  stages: [
    {
      id: "feed-the-hearth",
      title: "Feed the hearth",
      objectiveIds: ["deliver-bread"],
      guidance:
        "Gather wheat at Sunfield Farm, mill flour in Sunmead and bake bread in Eldenvik.",
    },
  ],
  journal: ["Bring 30 bread to Astrid in Eldenvik."],
  rewards: { coins: 250, experience: [{ skillId: "cooking", amount: 250 }] },
} satisfies QuestDefinition;
