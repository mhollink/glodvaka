import type { QuestDefinition } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { aFishermansTale } from "./005-a-fishermans-tale";

export const moreThanMorsel = {
  id: "more-than-a-morsel",
  name: "More Than a Morsel",
  description:
    "Help Astrid prepare food for the inhabitants and travellers of Eldenvik.",
  startNpcId: "astrid",
  completionNpcId: "astrid",
  requirements: [
    questComplete(aFishermansTale),
    minimalSkillLevel("cooking", 12),
  ],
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
    coins: 2_500,
    experience: [{ skillId: "cooking", amount: 775 }],
  },
} satisfies QuestDefinition;
