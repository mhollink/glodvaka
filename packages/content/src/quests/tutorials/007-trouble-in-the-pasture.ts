import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { questComplete } from "../quest-start-requirements";
import { aShieldForTheRoad } from "./004-a-shield-for-the-road";
import { moreThanMorsel } from "./006-more-than-morsel";

export const troubleInThePasture = {
  id: "trouble-in-the-pasture",
  name: "Trouble in the Pasture",
  description: "Investigate the damaged fences reported by a farmer.",
  questPoints: QuestWeight.Standard,
  startNpcId: "ragnar",
  completionNpcId: "ragnar",
  requirements: [
    questComplete(aShieldForTheRoad),
    questComplete(moreThanMorsel),
  ],
  objectives: [
    {
      id: "report",
      kind: "speak-to-npc",
      npcId: "gorm",
      description: "Ask Gorm what damaged the field.",
    },
    {
      id: "boars",
      kind: "kill-monsters",
      monsterId: "wild-boar",
      quantity: 12,
      description: "Defeat 12 wild boars.",
    },
  ],
  stages: [
    {
      id: "report",
      title: "Ask the farmer",
      objectiveIds: ["report"],
      guidance: "Find Gorm at Sunfield Farm.",
    },
    {
      id: "boars",
      title: "Protect the fields",
      objectiveIds: ["boars"],
      guidance:
        "Equip your gear at a bank, bring food and defeat 12 wild boars in Oakridge Woods. Return to Ragnar in Eldenvik.",
    },
  ],
  journal: ["Ask Gorm what damaged the field.", "Defeat 12 wild boars."],
  rewards: {
    coins: 1_500,
    experience: [{ skillId: "strength", amount: 1250 }],
    unlocks: ["Further adventures throughout the world"],
  },
} satisfies QuestDefinition;
