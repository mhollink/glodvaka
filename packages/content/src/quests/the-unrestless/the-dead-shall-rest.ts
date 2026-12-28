import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { tutorialCompleted } from "../tutorials";

export const theDeadShallRest = {
  id: "the-dead-shall-rest",
  name: "The Dead Shall Rest",
  description:
    "Repair the burial grounds and investigate why the recently deceased have risen.",
  questPoints: QuestWeight.Standard,
  startNpcId: "vidar",
  completionNpcId: "vidar",
  requirements: [tutorialCompleted()],
  objectives: [
    {
      id: "repairs",
      kind: "deliver-items",
      npcId: "vidar",
      items: [
        { itemId: "birch-plank", quantity: 100 },
        { itemId: "brass-ingot", quantity: 50 },
      ],
      description: "Deliver materials to repair the crypts.",
    },
    {
      id: "zombies",
      kind: "kill-monsters",
      monsterId: "zombie",
      quantity: 100,
      description: "Defeat 100 zombies.",
    },
    {
      id: "remains",
      kind: "deliver-items",
      items: [
        { itemId: "bones", quantity: 50 },
        { itemId: "cloth-scraps", quantity: 25 },
      ],
      description: "Bring bones and burial cloth to Vidar.",
    },
  ],
  stages: [
    {
      id: "repairing-crypts",
      title: "Repairing the Crypts",
      objectiveIds: ["repairs"],
      guidance:
        "Bring 100 birch planks and 50 brass ingots to Vidar in Oakridge.",
    },
    {
      id: "back-to-rest",
      title: "Back to Rest",
      objectiveIds: ["zombies"],
      guidance: "Defeat 100 zombies at the Old Barrow.",
    },
    {
      id: "investigate",
      title: "Investigate",
      objectiveIds: ["remains"],
      guidance:
        "Bring 50 bones and 25 cloth scraps to Vidar so he can examine the burial remains.",
    },
  ],
  journal: [
    "Bring 100 birch planks and 50 brass ingots to Vidar in Oakridge.",
    "Defeat 100 zombies at the Old Barrow.",
    "Bring 50 bones and 25 cloth scraps to Vidar so he can examine the burial remains.",
  ],
  rewards: {
    coins: 4_500,
    items: [{ itemId: "amulet-of-quiet-rest", quantity: 1 }],
    experience: [
      { skillId: "attack", amount: 1_200 },
      { skillId: "defense", amount: 1_000 },
      { skillId: "constitution", amount: 800 },
      { skillId: "smithing", amount: 500 },
    ],
  },
} satisfies QuestDefinition;
