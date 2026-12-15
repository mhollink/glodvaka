import type { QuestDefinition } from "@glodvaka/domain";

export const aHarbourInNeed = {
  id: "a-harbour-in-need",
  name: "A Harbour in Need",
  description: "Supply the harbour while the watch investigates missing cargo.",
  startNpcId: "solveig",
  completionNpcId: "solveig",
  objectives: [
    {
      id: "supplies",
      kind: "deliver-items",
      items: [
        { itemId: "bread", quantity: 30 },
        { itemId: "cooked-herring", quantity: 30 },
      ],
      description: "Deliver 30 bread and 30 cooked herring.",
    },
  ],
  stages: [
    {
      id: "supplies",
      title: "Stock the harbour",
      objectiveIds: ["supplies"],
      guidance:
        "Prepare or buy bread and cooked herring. Deliver them to Solveig at Northport.",
    },
  ],
  journal: ["Deliver 30 bread and 30 cooked herring."],
  rewards: {
    coins: 5_300,
    experience: [{ skillId: "cooking", amount: 2_000 }],
  },
} satisfies QuestDefinition;
