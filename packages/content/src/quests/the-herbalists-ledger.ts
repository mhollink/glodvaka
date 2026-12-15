import type { QuestDefinition } from "@glodvaka/domain";

export const theHerbalistsLedger = {
  id: "the-herbalists-ledger",
  name: "The Herbalist's Ledger",
  description:
    "Help identify the plants that grow among Eldermoor's mushrooms and undergrowth.",
  startNpcId: "yrsa",
  completionNpcId: "yrsa",
  objectives: [
    {
      id: "specimens",
      kind: "deliver-items",
      items: [
        { itemId: "valerian", quantity: 15 },
        { itemId: "moonwort", quantity: 10 },
        { itemId: "morel", quantity: 20 },
      ],
      description: "Deliver 15 valerian, 10 moonwort and 20 morels.",
    },
  ],
  stages: [
    {
      id: "specimens",
      title: "Collect specimens",
      objectiveIds: ["specimens"],
      guidance:
        "Herbs can appear as rare foraging drops; morels grow in Eldermoor. Bring the specimens to Yrsa.",
    },
  ],
  journal: ["Deliver 15 valerian, 10 moonwort and 20 morels."],
  rewards: {
    coins: 28_500,
    experience: [{ skillId: "foraging", amount: 5_750 }],
  },
} satisfies QuestDefinition;
