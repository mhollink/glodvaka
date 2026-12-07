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
      id: "gather-wheat",
      kind: "gather-items",
      description: "Gather wheat at Sunfield Farm.",
      activityId: "gather-wheat",
      nodeId: "goldvale-sunfield-farm",
      itemId: "wheat",
      quantity: 60,
    },
    {
      id: "mill-flour",
      kind: "produce-items",
      description: "Mill flour in Sunmead.",
      activityId: "mill-flour",
      nodeId: "sunmead",
      itemId: "flour",
      quantity: 15,
    },
    {
      id: "bake-bread",
      kind: "produce-items",
      description: "Bake bread at the hearth in Eldenvik.",
      activityId: "bake-bread",
      nodeId: "eldenvik",
      itemId: "bread",
      quantity: 30,
    },
    {
      id: "deliver-bread",
      kind: "deliver-items",
      description: "Set aside eight loaves for Astrid.",
      items: [{ itemId: "bread", quantity: 8 }],
    },
  ],
  journal: [
    "Gather 60 wheat at Sunfield Farm.",
    "Use the mill in Sunmead to make 15 bags of flour.",
    "Bake 30 loaves in Eldenvik and return to Astrid with eight. You may keep the rest.",
  ],
  rewards: { coins: 500, experience: [{ skillId: "cooking", amount: 100 }] },
} satisfies QuestDefinition;
