import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { questComplete } from "../quest-start-requirements";
import { theDeadShallRest } from "./the-dead-shall-rest";

export const forgottenRites = {
  id: "forgotten-rites",
  name: "Forgotten Rites",
  description:
    "Learn the old burial rites and investigate whether they were carried out properly.",
  questPoints: QuestWeight.Minor,
  startNpcId: "vidar",
  completionNpcId: "vidar",
  requirements: [questComplete(theDeadShallRest)],
  objectives: [
    {
      id: "ceremony",
      kind: "speak-to-npc",
      npcId: "hrothgar",
      description: "Ask Hrothgar about the ancient burial ceremony.",
    },
    {
      id: "herbs",
      kind: "deliver-items",
      npcId: "vidar",
      items: [
        { itemId: "yarrow", quantity: 50 },
        { itemId: "mugwort", quantity: 10 },
      ],
      description: "Deliver herbs for the burial ceremony.",
    },
    {
      id: "bones",
      kind: "deliver-items",
      items: [{ itemId: "bones", quantity: 100 }],
      description: "Bring 100 bones to Vidar for the ceremony.",
    },
  ],
  stages: [
    {
      id: "discover-ceremony",
      title: "Discover the Ancient Ceremony",
      objectiveIds: ["ceremony"],
      guidance: "Speak with Hrothgar at the Old Barrow about the burial rites.",
    },
    {
      id: "preparing-ceremony",
      title: "Preparing the Ceremony",
      objectiveIds: ["herbs"],
      guidance:
        "Deliver 50 yarrow and 10 mugwort to Vidar. Both herbs can be found while foraging.",
    },
    {
      id: "the-ceremony",
      title: "The Ceremony",
      objectiveIds: ["bones"],
      guidance:
        "Return to Vidar with 100 bones to perform the ceremony and compare his findings.",
    },
  ],
  journal: [
    "Speak with Hrothgar at the Old Barrow about the burial rites.",
    "Deliver 50 yarrow and 10 mugwort to Vidar. Both herbs can be found while foraging.",
    "Return to Vidar with 100 bones to perform the ceremony and compare his findings.",
  ],
  rewards: {
    coins: 6_000,
    experience: [{ skillId: "foraging", amount: 6_000 }],
  },
} satisfies QuestDefinition;
