import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { howlsInTheFrost } from "./howls-in-the-frost";

export const beneathTheRoots = {
  id: "beneath-the-roots",
  name: "Beneath the Roots",
  description: "Investigate the corruption with Yrsa and Alva in Eldermoor.",
  questPoints: QuestWeight.Standard,
  startNpcId: "yrsa",
  completionNpcId: "alva",
  requirements: [
    questComplete(howlsInTheFrost),
    minimalSkillLevel("fishing", 40),
  ],
  objectives: [
    {
      id: "consult",
      kind: "speak-to-npc",
      npcId: "alva",
      description: "Speak with Alva about the corrupted wildlife.",
    },
    {
      id: "samples",
      kind: "deliver-items",
      npcId: "alva",
      items: [
        { itemId: "raw-salmon", quantity: 100 },
        { itemId: "silverleaf", quantity: 10 },
        { itemId: "root-of-yggdrasil", quantity: 3 },
      ],
      description: "Deliver provisions and specimens to Alva.",
    },
    {
      id: "fragments",
      kind: "deliver-items",
      npcId: "alva",
      items: [{ itemId: "rune-fragment", quantity: 25 }],
      description: "Deliver 25 rune fragments to Alva.",
    },
    {
      id: "findings",
      kind: "speak-to-npc",
      npcId: "alva",
      description: "Discuss the results of Alva’s research.",
    },
  ],
  stages: [
    {
      id: "seeking-answers",
      title: "Seeking Answers",
      objectiveIds: ["consult"],
      guidance:
        "Speak with Alva in Alvheim about the reports from Goldvale and Frosthollow.",
    },
    {
      id: "woodland",
      title: "Investigate the Woodland",
      objectiveIds: ["samples"],
      guidance:
        "Deliver salmon, silverleaf and Roots of Yggdrasil to Alva. Salmon can be caught at the Mosswater.",
    },
    {
      id: "corruption",
      title: "Study the Corruption",
      objectiveIds: ["fragments"],
      guidance:
        "Bring 25 rune fragments to Alva. Forest wraiths in Duskgrove are one source.",
    },
    {
      id: "conclusions",
      title: "An Unnatural Influence",
      objectiveIds: ["findings"],
      guidance: "Speak with Alva again about the comparison.",
    },
  ],
  journal: [
    "Speak with Alva in Alvheim about the reports from Goldvale and Frosthollow.",
    "Deliver salmon, silverleaf and Roots of Yggdrasil to Alva. Salmon can be caught at the Mosswater.",
    "Bring 25 rune fragments to Alva. Forest wraiths in Duskgrove are one source.",
    "Speak with Alva again about the comparison.",
  ],
  rewards: {
    coins: 28_000,
    experience: [
      { skillId: "fishing", amount: 6_000 },
      { skillId: "foraging", amount: 8_000 },
      { skillId: "woodcutting", amount: 4_000 },
    ],
  },
} satisfies QuestDefinition;
