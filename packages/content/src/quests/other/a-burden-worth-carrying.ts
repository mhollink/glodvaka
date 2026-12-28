import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel } from "../quest-start-requirements";
import { tutorialCompleted } from "../tutorials";

export const aBurdenWorthCarrying = {
  id: "a-burden-worth-carrying",
  name: "A Burden Worth Carrying",
  description:
    "Help Haldor reopen his store by repairing his workshop and bringing supplies.",
  questPoints: QuestWeight.Standard,
  startNpcId: "haldor",
  completionNpcId: "haldor",
  requirements: [
    tutorialCompleted(),
    minimalSkillLevel("woodcutting", 15),
    minimalSkillLevel("woodworking", 5),
  ],
  objectives: [
    {
      id: "planks",
      kind: "deliver-items",
      items: [{ itemId: "oak-plank", quantity: 50 }],
      npcId: "haldor",
      description: "Deliver 50 oak planks to repair Haldor's workshop.",
    },
    {
      id: "supplies",
      kind: "deliver-items",
      items: [
        { itemId: "flour", quantity: 100 },
        { itemId: "feather", quantity: 250 },
        { itemId: "cowhide", quantity: 50 },
      ],
      npcId: "haldor",
      description: "Bring Haldor some stock so he can reopen his store.",
    },
    {
      id: "upgrades",
      kind: "deliver-items",
      items: [
        { itemId: "spider-silk", quantity: 75 },
        { itemId: "cloth-scraps", quantity: 100 },
        { itemId: "brass-ingot", quantity: 50 },
      ],
      npcId: "haldor",
      description: "Bring Haldor materials to repair and upgrade your bag.",
    },
  ],
  stages: [
    {
      id: "repairs",
      title: "Repair the workshop",
      objectiveIds: ["planks"],
    },
    {
      id: "stock",
      title: "Supply the store",
      objectiveIds: ["supplies"],
    },
    {
      id: "backpack",
      title: "Upgrade your backpack",
      objectiveIds: ["upgrades"],
    },
  ],
  journal: [
    "Bring Haldor 50 oak planks for repairs",
    "Deliver wares for Haldors travellers store",
    "Provide Haldor materials to upgrade your backpack",
  ],
  rewards: {
    coins: 1200,
    unlocks: ["Trading with merchants", "Access to Haldors backpack-upgrades"],
  },
} satisfies QuestDefinition;
