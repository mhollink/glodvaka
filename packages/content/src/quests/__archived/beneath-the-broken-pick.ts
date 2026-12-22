import type { QuestDefinition } from "@glodvaka/domain";

export const beneathTheBrokenPick = {
  id: "beneath-the-broken-pick",
  name: "Beneath the Broken Pick",
  description: "Find evidence of a missing miner and let Rurik examine it.",
  startNpcId: "njal",
  completionNpcId: "njal",
  objectives: [
    {
      id: "clear",
      kind: "kill-monsters",
      monsterId: "rogue-miner",
      quantity: 20,
      description: "Defeat 20 rogue miners.",
    },
    {
      id: "pendant",
      kind: "deliver-items",
      items: [{ itemId: "missing-miners-pendant", quantity: 1 }],
      description: "Hand the missing miner's pendant to Rurik.",
      npcId: "rurik",
    },
    {
      id: "return",
      kind: "speak-to-npc",
      npcId: "njal",
      description: "Tell Njal what Rurik discovered.",
    },
  ],
  stages: [
    {
      id: "clear",
      title: "The abandoned passage",
      objectiveIds: ["clear"],
      guidance: "Defeat rogue miners at Broken Pick Mine.",
    },
    {
      id: "pendant",
      title: "Recover the pendant",
      objectiveIds: ["pendant"],
      guidance:
        "Continue fighting rogue miners until the unique pendant drops. Take it to Rurik in Stonehelm.",
    },
    {
      id: "return",
      title: "A difficult report",
      objectiveIds: ["return"],
      guidance: "Return to Njal at Broken Pick Mine.",
    },
  ],
  journal: [
    "Defeat 20 rogue miners.",
    "Hand the missing miner's pendant to Rurik.",
    "Tell Njal what Rurik discovered.",
  ],
  rewards: {
    coins: 15_000,
    experience: [
      { skillId: "constitution", amount: 3_600 },
      { skillId: "attack", amount: 3_000 },
    ],
  },
} satisfies QuestDefinition;
