import type { QuestDefinition } from "@glodvaka/domain";

import { tutorialCompleted } from "../tutorials/tutorial-completed";

export const aBurdenWorthCarrying = {
  id: "a-burden-worth-carrying",
  name: "A Burden Worth Carrying",
  description:
    "Help Haldor replenish his packing supplies and unlock permanent backpack upgrades.",
  startNpcId: "haldor",
  completionNpcId: "haldor",
  requirements: [tutorialCompleted()],
  objectives: [
    {
      id: "supplies",
      kind: "deliver-items",
      items: [
        { itemId: "cloth-scraps", quantity: 10 },
        { itemId: "birch-plank", quantity: 12 },
      ],
      description: "Bring Haldor 10 cloth scraps and 12 birch planks.",
    },
  ],
  stages: [
    {
      id: "supplies",
      title: "Repair supplies",
      objectiveIds: ["supplies"],
      guidance:
        "Cloth scraps drop from enemies; birch planks can be made from birch logs at a sawmill. Buy or gather the supplies and bring them to Haldor.",
    },
  ],
  journal: ["Bring Haldor 10 cloth scraps and 12 birch planks."],
  rewards: {
    coins: 500,
    unlocks: ["Trading with merchants", "Access to Haldors backpack-upgrades"],
  },
} satisfies QuestDefinition;
