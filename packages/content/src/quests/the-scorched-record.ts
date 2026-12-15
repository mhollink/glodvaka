import type { QuestDefinition } from "@glodvaka/domain";

export const theScorchedRecord = {
  id: "the-scorched-record",
  name: "The Scorched Record",
  description:
    "Recover a seal from the ancient citadel and let Vigdis consider its significance.",
  startNpcId: "gerd",
  completionNpcId: "gerd",
  requirements: [
    {
      kind: "quest-status",
      questId: "a-language-of-stone",
      status: "completed",
    },
    {
      kind: "quest-status",
      questId: "the-sentinels-watch",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "citadel-1",
      kind: "kill-monsters",
      monsterId: "ashen-warrior",
      quantity: 25,
      description: "Defeat 25 ashen warriors.",
    },
    {
      id: "citadel-2",
      kind: "kill-monsters",
      monsterId: "ashen-marksman",
      quantity: 20,
      description: "Defeat 20 ashen marksmen.",
    },
    {
      id: "seal",
      kind: "deliver-items",
      items: [{ itemId: "scorched-citadel-seal", quantity: 1 }],
      description: "Hand the scorched citadel seal to Vigdis.",
      npcId: "vigdis",
    },
  ],
  stages: [
    {
      id: "citadel",
      title: "Clear the citadel",
      objectiveIds: ["citadel-1", "citadel-2"],
      guidance:
        "Fight ashen warriors and ashen marksmen at the Scorched Citadel.",
    },
    {
      id: "seal",
      title: "Recover the seal",
      objectiveIds: ["seal"],
      guidance:
        "Fight the Ashen Warlord until the unique seal drops, then hand it to Vigdis at Svartholt.",
    },
  ],
  journal: [
    "Defeat 25 ashen warriors.",
    "Defeat 20 ashen marksmen.",
    "Hand the scorched citadel seal to Vigdis.",
  ],
  rewards: {
    coins: 150_000,
    experience: [
      { skillId: "attack", amount: 19_500 },
      { skillId: "constitution", amount: 15_000 },
    ],
  },
} satisfies QuestDefinition;
