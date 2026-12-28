import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel } from "../quest-start-requirements";
import { tutorialCompleted } from "../tutorials";

export const wolvesAtTheGate = {
  id: "wolves-at-the-gate",
  name: "Wolves at the Gate",
  description:
    "Protect Goldvale from unusually aggressive wolves and investigate their behaviour.",
  questPoints: QuestWeight.Standard,
  startNpcId: "ragnar",
  completionNpcId: "renfri",
  requirements: [
    tutorialCompleted(),
    minimalSkillLevel("mining", 15),
    minimalSkillLevel("smithing", 15),
  ],
  objectives: [
    {
      id: "fortify",
      kind: "deliver-items",
      npcId: "ragnar",
      items: [
        { itemId: "birch-plank", quantity: 100 },
        { itemId: "iron-ingot", quantity: 25 },
      ],
      description: "Deliver materials to reinforce the settlement walls.",
    },
    {
      id: "wolves",
      kind: "kill-monsters",
      monsterId: "grey-wolf",
      quantity: 75,
      description: "Defeat 75 grey wolves.",
    },
    {
      id: "report",
      kind: "speak-to-npc",
      npcId: "ragnar",
      description: "Report your findings to Ragnar.",
    },
    {
      id: "consult",
      kind: "speak-to-npc",
      npcId: "renfri",
      description: "Speak with Renfri about the wolves.",
    },
    {
      id: "fangs",
      kind: "deliver-items",
      items: [{ itemId: "wolf-fang", quantity: 5 }],
      description: "Bring five wolf fangs to Renfri.",
    },
  ],
  stages: [
    {
      id: "fortifications",
      title: "Protecting the Homestead",
      objectiveIds: ["fortify"],
      guidance:
        "Deliver 100 birch planks and 25 iron ingots to Ragnar in Eldenvik.",
    },
    {
      id: "drive-back",
      title: "Drive Back the Pack",
      objectiveIds: ["wolves"],
      guidance: "Defeat 75 grey wolves at Wolf Clearing.",
    },
    {
      id: "report",
      title: "Unusual Findings",
      objectiveIds: ["report"],
      guidance: "Return to Ragnar in Eldenvik and discuss the wolves.",
    },
    {
      id: "evidence",
      title: "Evidence for the Herbalist",
      objectiveIds: ["consult", "fangs"],
      guidance:
        "Speak with Renfri in Greenhollow and bring her five wolf fangs.",
    },
  ],
  journal: [
    "Deliver 100 birch planks and 25 iron ingots to Ragnar in Eldenvik.",
    "Defeat 75 grey wolves at Wolf Clearing.",
    "Return to Ragnar in Eldenvik and discuss the wolves.",
    "Speak with Renfri in Greenhollow and bring her five wolf fangs.",
  ],
  rewards: {
    coins: 4_500,
    experience: [
      { skillId: "attack", amount: 1_500 },
      { skillId: "defense", amount: 1_200 },
      { skillId: "smithing", amount: 700 },
    ],
  },
} satisfies QuestDefinition;
