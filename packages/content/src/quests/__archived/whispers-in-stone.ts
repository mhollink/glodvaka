import type { QuestDefinition } from "@glodvaka/domain";

export const whispersInStone = {
  id: "whispers-in-stone",
  name: "Whispers in Stone",
  description:
    "Bring Vidar a newly discovered inscribed shard and help compare it with ordinary rune fragments.",
  startNpcId: "vidar",
  completionNpcId: "vidar",
  requirements: [
    {
      kind: "quest-status",
      questId: "the-forgotten-barrow",
      status: "completed",
    },
    { kind: "flag", flagId: "quest-loot:inscribed-barrow-shard" },
  ],
  objectives: [
    {
      id: "shard",
      kind: "deliver-items",
      items: [{ itemId: "inscribed-barrow-shard", quantity: 1 }],
      description: "Give Vidar the inscribed barrow shard.",
      npcId: "vidar",
    },
    {
      id: "fragments",
      kind: "deliver-items",
      items: [{ itemId: "rune-fragment", quantity: 6 }],
      description: "Bring Vidar 6 rune fragments.",
    },
  ],
  stages: [
    {
      id: "shard",
      title: "A peculiar discovery",
      objectiveIds: ["shard"],
      guidance: "Hand the unique barrow shard to Vidar.",
    },
    {
      id: "fragments",
      title: "Compare the marks",
      objectiveIds: ["fragments"],
      guidance:
        "Draugar drop rune fragments at the Old Barrow. Existing banked fragments also count.",
    },
  ],
  journal: [
    "Give Vidar the inscribed barrow shard.",
    "Bring Vidar 6 rune fragments.",
  ],
  rewards: {
    coins: 7_700,
    experience: [{ skillId: "constitution", amount: 800 }],
  },
} satisfies QuestDefinition;
