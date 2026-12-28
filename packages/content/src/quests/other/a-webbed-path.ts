import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { tutorialCompleted } from "../tutorials";

export const aWebbedPath = {
  id: "a-webbed-path",
  name: "A Webbed Path",
  description:
    "Clear the woodland paths so Aksel and Goldvale's woodcutters can return to work.",
  questPoints: QuestWeight.Minor,
  startNpcId: "aksel",
  completionNpcId: "aksel",
  requirements: [tutorialCompleted()],
  objectives: [
    {
      id: "forest-spiders",
      kind: "kill-monsters",
      monsterId: "forest-spider",
      quantity: 40,
      description: "Defeat 40 forest spiders.",
    },
    {
      id: "giant-spiders",
      kind: "kill-monsters",
      monsterId: "giant-spider",
      quantity: 15,
      description: "Defeat 15 giant spiders.",
    },
  ],
  stages: [
    {
      id: "clearing-woodland",
      title: "Clearing the Woodland",
      objectiveIds: ["forest-spiders", "giant-spiders"],
      guidance:
        "Defeat 40 forest spiders and 15 giant spiders at the Greenwoods, then return to Aksel.",
    },
  ],
  journal: [
    "Defeat 40 forest spiders and 15 giant spiders at the Greenwoods, then return to Aksel.",
  ],
  rewards: {
    coins: 2_500,
    experience: [
      { skillId: "attack", amount: 1_500 },
      { skillId: "constitution", amount: 1_000 },
    ],
  },
} satisfies QuestDefinition;
