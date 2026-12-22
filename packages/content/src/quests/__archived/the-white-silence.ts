import type { QuestDefinition } from "@glodvaka/domain";

export const theWhiteSilence = {
  id: "the-white-silence",
  name: "The White Silence",
  description:
    "Investigate the creatures in Winterfang Cavern before another expedition sets out.",
  startNpcId: "sigurd",
  completionNpcId: "sigurd",
  objectives: [
    {
      id: "trolls",
      kind: "kill-monsters",
      monsterId: "ice-troll",
      quantity: 20,
      description: "Defeat 20 ice trolls.",
    },
    {
      id: "wraiths",
      kind: "kill-monsters",
      monsterId: "frost-wraith",
      quantity: 15,
      description: "Defeat 15 frost wraiths.",
    },
  ],
  stages: [
    {
      id: "trolls",
      title: "Clear the cavern",
      objectiveIds: ["trolls"],
      guidance: "Fight ice trolls at Winterfang Cavern.",
    },
    {
      id: "wraiths",
      title: "The voices in the ice",
      objectiveIds: ["wraiths"],
      guidance: "Fight frost wraiths in Winterfang Cavern.",
    },
  ],
  journal: ["Defeat 20 ice trolls.", "Defeat 15 frost wraiths."],
  rewards: {
    coins: 40_000,
    experience: [
      { skillId: "constitution", amount: 5_000 },
      { skillId: "attack", amount: 4_500 },
    ],
  },
} satisfies QuestDefinition;
