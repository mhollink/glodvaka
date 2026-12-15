import type { QuestDefinition } from "@glodvaka/domain";

export const theKilnNeverSleeps = {
  id: "the-kiln-never-sleeps",
  name: "The Kiln Never Sleeps",
  description: "Replenish the fuel that keeps the kilns and workshops working.",
  startNpcId: "dagna",
  completionNpcId: "dagna",
  objectives: [
    {
      id: "fuel",
      kind: "deliver-items",
      items: [{ itemId: "coal", quantity: 60 }],
      description: "Deliver 60 coal to Dagna.",
    },
  ],
  stages: [
    {
      id: "fuel",
      title: "Fuel for the kiln",
      objectiveIds: ["fuel"],
      guidance:
        "Coal can be mined at Blackstone Colliery. Any banked coal counts.",
    },
  ],
  journal: ["Deliver 60 coal to Dagna."],
  rewards: {
    coins: 2300,
    experience: [{ skillId: "mining", amount: 900 }],
  },
} satisfies QuestDefinition;
