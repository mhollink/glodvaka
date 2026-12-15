import type { QuestDefinition } from "@glodvaka/domain";

export const fireInTheMetal = {
  id: "fire-in-the-metal",
  name: "Fire in the Metal",
  description: "Work embersteel and compare it with ordinary forged metal.",
  startNpcId: "ivar",
  completionNpcId: "ivar",
  requirements: [
    {
      kind: "quest-status",
      questId: "the-forgotten-forge",
      status: "completed",
    },
    { kind: "skill-level", skillId: "smithing", level: 76 },
  ],
  objectives: [
    {
      id: "ingots",
      kind: "produce-items",
      activityId: "melt-embersteel-ingots",
      itemId: "embersteel-ingot",
      quantity: 12,
      description: "Smelt 12 embersteel ingots.",
    },
    {
      id: "blade",
      kind: "produce-items",
      activityId: "smith-embersteel-sword",
      itemId: "embersteel-sword",
      quantity: 1,
      description: "Forge an embersteel sword.",
    },
  ],
  stages: [
    {
      id: "ingots",
      title: "Work embersteel",
      objectiveIds: ["ingots"],
      guidance:
        "Mine embersteel or source the ore, then smelt ingots at a forge with coal. Smithing level 75 is required.",
    },
    {
      id: "blade",
      title: "The finished blade",
      objectiveIds: ["blade"],
      guidance: "Forge an embersteel sword.",
    },
  ],
  journal: ["Smelt 12 embersteel ingots.", "Forge an embersteel sword."],
  rewards: {
    coins: 100_000,
    experience: [{ skillId: "smithing", amount: 18_000 }],
  },
} satisfies QuestDefinition;
