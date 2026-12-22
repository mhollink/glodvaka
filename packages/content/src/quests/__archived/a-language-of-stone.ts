import type { QuestDefinition } from "@glodvaka/domain";

export const aLanguageOfStone = {
  id: "a-language-of-stone",
  name: "A Language of Stone",
  description:
    "Compare the findings from Goldvale and Ironridge with Eldermoor's rune records.",
  startNpcId: "alva",
  completionNpcId: "alva",
  requirements: [
    { kind: "quest-status", questId: "stones-that-speak", status: "completed" },
  ],
  objectives: [
    {
      id: "fragments",
      kind: "deliver-items",
      items: [{ itemId: "rune-fragment", quantity: 12 }],
      description: "Give Alva 12 rune fragments.",
      npcId: "alva",
    },
    {
      id: "tradition",
      kind: "speak-to-npc",
      npcId: "idun",
      description: "Ask Idun about the boundary marks.",
    },
  ],
  stages: [
    {
      id: "fragments",
      title: "Compare the fragments",
      objectiveIds: ["fragments"],
      guidance: "Bring twelve rune fragments to Alva in Alvheim.",
    },
    {
      id: "tradition",
      title: "The oral record",
      objectiveIds: ["tradition"],
      guidance: "Speak to Idun in Yggard.",
    },
  ],
  journal: [
    "Give Alva 12 rune fragments.",
    "Ask Idun about the boundary marks.",
  ],
  rewards: {
    coins: 30_500,
    experience: [{ skillId: "constitution", amount: 5_500 }],
  },
} satisfies QuestDefinition;
