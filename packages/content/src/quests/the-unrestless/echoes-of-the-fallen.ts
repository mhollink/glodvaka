import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { forgottenRites } from "./forgotten-rites";

export const echoesOfTheFallen = {
  id: "echoes-of-the-fallen",
  name: "Echoes of the Fallen",
  description:
    "Supply Ragnar's watch, confront the draugar and retrieve a fragment of their burial rune.",
  questPoints: QuestWeight.Substantial,
  startNpcId: "vidar",
  completionNpcId: "vidar",
  requirements: [
    questComplete(forgottenRites),
    minimalSkillLevel("mining", 15),
    minimalSkillLevel("smithing", 21),
    minimalSkillLevel("cooking", 20),
  ],
  objectives: [
    {
      id: "provisions",
      kind: "deliver-items",
      npcId: "ragnar",
      items: [
        { itemId: "cooked-bear-meat", quantity: 100 },
        { itemId: "iron-sword", quantity: 20 },
        { itemId: "iron-mail-shirt", quantity: 20 },
        { itemId: "iron-mail-leggings", quantity: 20 },
      ],
      description: "Deliver food, weapons and armour to Ragnar.",
    },
    {
      id: "draugar",
      kind: "kill-monsters",
      monsterId: "draugar",
      quantity: 200,
      description: "Defeat 200 draugar.",
    },
    {
      id: "fragment",
      kind: "deliver-items",
      items: [{ itemId: "fragment-of-a-burial-rune", quantity: 1 }],
      description: "Deliver a Fragment of a Burial Rune to Vidar.",
    },
  ],
  stages: [
    {
      id: "preparing-against-dead",
      title: "Preparing Against the Dead",
      objectiveIds: ["provisions"],
      guidance:
        "Bring the requested bear meat, iron short swords and mail armour to Ragnar in Eldenvik.",
    },
    {
      id: "back-to-sleep",
      title: "Back to Sleep",
      objectiveIds: ["draugar", "fragment"],
      guidance:
        "Defeat 200 draugar at the Old Barrow and recover a Fragment of a Burial Rune. Bring it to Vidar in Oakridge.",
    },
  ],
  journal: [
    "Bring the requested bear meat, iron short swords and mail armour to Ragnar in Eldenvik.",
    "Defeat 200 draugar at the Old Barrow and recover a Fragment of a Burial Rune. Bring it to Vidar in Oakridge.",
  ],
  rewards: {
    coins: 30_000,
    experience: [
      { skillId: "attack", amount: 3_500 },
      { skillId: "strength", amount: 3_500 },
      { skillId: "defense", amount: 4_000 },
      { skillId: "constitution", amount: 6_000 },
      { skillId: "smithing", amount: 4_500 },
      { skillId: "cooking", amount: 1_500 },
    ],
  },
} satisfies QuestDefinition;
