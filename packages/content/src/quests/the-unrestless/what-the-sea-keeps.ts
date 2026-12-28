import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { echoesOfTheFallen } from "./echoes-of-the-fallen";

export const whatTheSeaKeeps = {
  id: "what-the-sea-keeps",
  name: "What the Sea Keeps",
  description:
    "Aid the coastal settlements and learn what the survivors witnessed at the Drowned Barrow.",
  questPoints: QuestWeight.Standard,
  startNpcId: "vidar",
  completionNpcId: "sigrun",
  requirements: [
    questComplete(echoesOfTheFallen),
    minimalSkillLevel("fishing", 15),
    minimalSkillLevel("woodcutting", 15),
  ],
  objectives: [
    {
      id: "runa",
      kind: "speak-to-npc",
      npcId: "runa",
      description: "Speak with Runa about reports from the coast.",
    },
    {
      id: "shipments",
      kind: "deliver-items",
      npcId: "runa",
      items: [
        { itemId: "raw-herring", quantity: 150 },
        { itemId: "oak-plank", quantity: 100 },
      ],
      description: "Deliver replacement provisions and timber to Runa.",
    },
    {
      id: "survivor",
      kind: "speak-to-npc",
      npcId: "sigrun",
      description: "Speak with Sigrun, a survivor at the Drowned Barrow.",
    },
  ],
  stages: [
    {
      id: "word-from-the-coast",
      title: "Word from the Coast",
      objectiveIds: ["runa"],
      guidance:
        "Speak with Runa in Havngard, Westshore, about the figures emerging from the sea.",
    },
    {
      id: "recover-shipments",
      title: "Recover the Shipments",
      objectiveIds: ["shipments"],
      guidance:
        "Deliver 150 raw herring and 100 oak planks to Runa in Havngard.",
    },
    {
      id: "survivors",
      title: "Survivors",
      objectiveIds: ["survivor"],
      guidance:
        "Find Sigrun at the Drowned Barrow and listen to her account of the attack.",
    },
  ],
  journal: [
    "Speak with Runa in Havngard, Westshore, about the figures emerging from the sea.",
    "Deliver 150 raw herring and 100 oak planks to Runa in Havngard.",
    "Find Sigrun at the Drowned Barrow and listen to her account of the attack.",
  ],
  rewards: {
    coins: 12_000,
    items: [{ itemId: "seafarers-boots", quantity: 1 }],
    experience: [
      { skillId: "fishing", amount: 4_000 },
      { skillId: "woodcutting", amount: 3_000 },
      { skillId: "woodworking", amount: 1_500 },
    ],
  },
} satisfies QuestDefinition;
