import type { QuestDefinition } from "@glodvaka/domain";

export const stonesThatSpeak = {
  id: "stones-that-speak",
  name: "Stones That Speak",
  description:
    "Compare Vidar's runic findings with Ketil's survey at Stonehall Ruins.",
  startNpcId: "rurik",
  completionNpcId: "rurik",
  requirements: [
    { kind: "quest-status", questId: "whispers-in-stone", status: "completed" },
    {
      kind: "quest-status",
      questId: "beneath-the-broken-pick",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "survey",
      kind: "speak-to-npc",
      npcId: "ketil",
      description: "Ask Ketil about the stone markings.",
    },
    {
      id: "golems",
      kind: "kill-monsters",
      monsterId: "stone-golem",
      quantity: 15,
      description: "Defeat 15 stone golems.",
    },
  ],
  stages: [
    {
      id: "survey",
      title: "The surveyor's account",
      objectiveIds: ["survey"],
      guidance: "Speak to Ketil at Stonehall Ruins.",
    },
    {
      id: "golems",
      title: "Clear the survey site",
      objectiveIds: ["golems"],
      guidance: "Fight stone golems at Stonehall Ruins.",
    },
  ],
  journal: ["Ask Ketil about the stone markings.", "Defeat 15 stone golems."],
  rewards: {
    coins: 25_000,
    experience: [{ skillId: "defense", amount: 5_750 }],
  },
} satisfies QuestDefinition;
