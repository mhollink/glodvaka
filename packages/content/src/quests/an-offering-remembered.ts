import type { QuestDefinition } from "@glodvaka/domain";

export const anOfferingRemembered = {
  id: "an-offering-remembered",
  name: "An Offering Remembered",
  description:
    "Learn why the older customs survived and share a modest offering.",
  startNpcId: "idun",
  completionNpcId: "idun",
  objectives: [
    {
      id: "memory",
      kind: "speak-to-npc",
      npcId: "soren",
      description: "Ask Soren about the old offerings.",
    },
    {
      id: "offering",
      kind: "deliver-items",
      items: [
        { itemId: "bread", quantity: 40 },
        { itemId: "chanterelle", quantity: 20 },
      ],
      description: "Deliver 40 bread and 20 chanterelles.",
    },
  ],
  stages: [
    {
      id: "memory",
      title: "An old custom",
      objectiveIds: ["memory"],
      guidance: "Speak to Soren in Elderwild.",
    },
    {
      id: "offering",
      title: "Food for travellers",
      objectiveIds: ["offering"],
      guidance: "Bring bread and chanterelles to Idun at Yggard.",
    },
  ],
  journal: [
    "Ask Soren about the old offerings.",
    "Deliver 40 bread and 20 chanterelles.",
  ],
  rewards: {
    coins: 16_000,
    experience: [
      { skillId: "foraging", amount: 2_000 },
      { skillId: "cooking", amount: 2_000 },
    ],
  },
} satisfies QuestDefinition;
