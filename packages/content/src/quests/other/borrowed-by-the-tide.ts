import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { tutorialCompleted } from "../tutorials";

export const borrowedByTheTide = {
  id: "borrowed-by-the-tide",
  name: "Borrowed by the Tide",
  description:
    "Recover a lost keepsake from the crabs of Saltwind Cove and return it to its owner.",
  questPoints: QuestWeight.Minor,
  startNpcId: "siv",
  completionNpcId: "ingrid",
  requirements: [tutorialCompleted()],
  objectives: [
    {
      id: "crabs",
      kind: "kill-monsters",
      monsterId: "giant-crab",
      quantity: 25,
      description: "Defeat 25 giant crabs.",
    },
    {
      id: "identify",
      kind: "speak-to-npc",
      npcId: "siv",
      description: "Recover the Salt-worn Locket and show it to Siv.",
    },
    {
      id: "locket",
      kind: "deliver-items",
      items: [{ itemId: "salt-worn-locket", quantity: 1 }],
      description: "Return the Salt-worn Locket to Ingrid.",
    },
  ],
  stages: [
    {
      id: "rocks",
      title: "Among the Rocks",
      objectiveIds: ["crabs"],
      guidance:
        "Defeat twenty-five giant crabs at Saltwind Cove. Look for the Salt-worn Locket as you hunt.",
    },
    {
      id: "identify",
      title: "Identifying the Keepsake",
      objectiveIds: ["identify"],
      guidance:
        "Bring the locket to Siv at Saltwind Cove to identify its owner. Continue hunting giant crabs if it has not turned up.",
    },
    {
      id: "return",
      title: "Returning the Keepsake",
      objectiveIds: ["locket"],
      guidance:
        "Return the Salt-worn Locket to Ingrid at the inn in Northport.",
    },
  ],
  journal: [
    "Defeat twenty-five giant crabs at Saltwind Cove. Look for the Salt-worn Locket as you hunt.",
    "Bring the locket to Siv at Saltwind Cove to identify its owner. Continue hunting giant crabs if it has not turned up.",
    "Return the Salt-worn Locket to Ingrid at the inn in Northport.",
  ],
  rewards: {
    coins: 5_000,
    experience: [
      { skillId: "attack", amount: 1_500 },
      { skillId: "defense", amount: 2_000 },
    ],
  },
} satisfies QuestDefinition;
