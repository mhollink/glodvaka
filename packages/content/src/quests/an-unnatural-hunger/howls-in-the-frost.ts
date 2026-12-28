import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { againstTheirNature } from "./against-their-nature";

export const howlsInTheFrost = {
  id: "howls-in-the-frost",
  name: "Howls in the Frost",
  description:
    "Support the hunters and uncover evidence of a wider disturbance.",
  questPoints: QuestWeight.Substantial,
  startNpcId: "sven",
  completionNpcId: "sven",
  requirements: [
    questComplete(againstTheirNature),
    minimalSkillLevel("woodworking", 20),
  ],
  objectives: [
    {
      id: "support",
      kind: "deliver-items",
      npcId: "sven",
      items: [
        { itemId: "bream-on-hearthbread", quantity: 100 },
        { itemId: "iron-arrow", quantity: 500 },
        { itemId: "cowhide", quantity: 50 },
      ],
      description: "Deliver provisions and equipment to Sven.",
    },
    {
      id: "wolves",
      kind: "kill-monsters",
      monsterId: "frost-wolf",
      quantity: 150,
      description: "Defeat 150 frost wolves.",
    },
    {
      id: "fang",
      kind: "deliver-items",
      items: [{ itemId: "tainted-frost-fang", quantity: 1 }],
      description: "Bring the Tainted Frost Fang to Sven.",
    },
  ],
  stages: [
    {
      id: "support",
      title: "Support the Hunters",
      objectiveIds: ["support"],
      guidance:
        "Deliver the requested food, arrows and hides to Sven in Rimewood Forest.",
    },
    {
      id: "thin-pack",
      title: "Thin the Pack",
      objectiveIds: ["wolves"],
      guidance:
        "Defeat 150 frost wolves in Rimewood Forest. Look for an unusual fang while hunting.",
    },
    {
      id: "evidence",
      title: "Evidence in the Snow",
      objectiveIds: ["fang"],
      guidance:
        "Return the Tainted Frost Fang to Sven. Continue hunting frost wolves if you have not found it.",
    },
  ],
  journal: [
    "Deliver the requested food, arrows and hides to Sven in Rimewood Forest.",
    "Defeat 150 frost wolves in Rimewood Forest. Look for an unusual fang while hunting.",
    "Return the Tainted Frost Fang to Sven. Continue hunting frost wolves if you have not found it.",
  ],
  rewards: {
    coins: 20_000,
    experience: [
      { skillId: "attack", amount: 3_000 },
      { skillId: "strength", amount: 3_000 },
      { skillId: "defense", amount: 4_000 },
      { skillId: "constitution", amount: 6_000 },
      { skillId: "woodworking", amount: 1_800 },
    ],
  },
} satisfies QuestDefinition;
