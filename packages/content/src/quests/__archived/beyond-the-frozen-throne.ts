import type { QuestDefinition } from "@glodvaka/domain";

export const beyondTheFrozenThrone = {
  id: "beyond-the-frozen-throne",
  name: "Beyond the Frozen Throne",
  description:
    "Investigate the northern stronghold and report what remains of its king.",
  startNpcId: "freydis",
  completionNpcId: "freydis",
  requirements: [
    {
      kind: "quest-status",
      questId: "the-king-without-a-name",
      status: "completed",
    },
  ],
  objectives: [
    {
      id: "jotnar",
      kind: "kill-monsters",
      monsterId: "frost-jotunn",
      quantity: 10,
      description: "Defeat 10 frost jotnar.",
    },
    {
      id: "throne",
      kind: "kill-monsters",
      monsterId: "hrimnir",
      quantity: 1,
      description: "Defeat Hrimnir.",
    },
  ],
  stages: [
    {
      id: "jotnar",
      title: "Prove the approach",
      objectiveIds: ["jotnar"],
      guidance: "Fight frost jotnar at Jotun's Rest.",
    },
    {
      id: "throne",
      title: "The Frozen Throne",
      objectiveIds: ["throne"],
      guidance:
        "Confront Hrimnir at the Frozen Throne. Bring appropriate food and equipment.",
    },
  ],
  journal: ["Defeat 10 frost jotnar.", "Defeat Hrimnir."],
  rewards: {
    coins: 150_000,
    experience: [
      { skillId: "attack", amount: 20_000 },
      { skillId: "defense", amount: 14_000 },
    ],
  },
} satisfies QuestDefinition;
