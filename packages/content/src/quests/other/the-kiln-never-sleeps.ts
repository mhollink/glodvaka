import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel } from "../quest-start-requirements";
import { tutorialCompleted } from "../tutorials";

export const theKilnNeverSleeps = {
  id: "the-kiln-never-sleeps",
  name: "The Kiln Never Sleeps",
  description:
    "Replenish the coal that keeps the kilns and workshops of Grjotvik working.",
  questPoints: QuestWeight.Minor,
  startNpcId: "dagna",
  completionNpcId: "dagna",
  requirements: [tutorialCompleted(), minimalSkillLevel("mining", 30)],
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
      title: "Fuel for the Kiln",
      objectiveIds: ["fuel"],
      guidance:
        "Bring sixty coal to Dagna in Grjotvik. Coal can be mined at Blackstone Colliery; existing banked coal counts.",
    },
  ],
  journal: [
    "Bring sixty coal to Dagna in Grjotvik. Coal can be mined at Blackstone Colliery; existing banked coal counts.",
  ],
  rewards: {
    coins: 6_000,
    experience: [{ skillId: "mining", amount: 2_000 }],
  },
} satisfies QuestDefinition;
