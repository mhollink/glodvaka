import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { theGatheringStorm } from "./003-the-gathering-storm";

export const noSafeHaven = {
  id: "no-safe-haven",
  name: "No Safe Haven",
  description: "Eradicate the remaining stronghold of organised banditry.",
  questPoints: QuestWeight.Major,
  startNpcId: "knut",
  completionNpcId: "ragnar",
  requirements: [
    questComplete(theGatheringStorm),
    minimalSkillLevel("smithing", 30),
    minimalSkillLevel("woodworking", 35),
    minimalSkillLevel("mining", 30),
    minimalSkillLevel("foraging", 15),
  ],
  objectives: [
    {
      id: "next-steps",
      kind: "speak-to-npc",
      npcId: "ragnar",
      description: "Speak to Ragnar about the next move",
    },
    {
      id: "preparing",
      kind: "deliver-items",
      npcId: "ragnar",
      description: "Prepare Ragnar's men for the advance",
      items: [
        { itemId: "beef-stew", quantity: 200 },
        { itemId: "steel-ingot", quantity: 50 },
        { itemId: "steel-arrow", quantity: 500 },
      ],
    },
    {
      id: "attack-1",
      kind: "kill-monsters",
      monsterId: "mountain-bandit",
      quantity: 250,
      description: "Defeat 250 bandits.",
    },
    {
      id: "reprovision",
      kind: "deliver-items",
      npcId: "ragnar",
      description: "Reprovision the campagne",
      items: [
        { itemId: "beef-stew", quantity: 100 },
        { itemId: "steel-ingot", quantity: 25 },
      ],
    },
    {
      id: "attack-2",
      kind: "kill-monsters",
      monsterId: "mountain-bandit",
      quantity: 100,
      description: "Defeat 100 bandits.",
    },
  ],
  stages: [
    {
      id: "discuss-next-steps",
      title: "Planning the next step",
      objectiveIds: ["next-steps"],
      guidance: "Speak with Ragnar in Eldenvik about the cargo manifest.",
    },
    {
      id: "getting-ready",
      title: "Provisioning the Expedition",
      objectiveIds: ["preparing"],
      guidance: "Gather and deliver the supplies requested by Ragnar.",
    },
    {
      id: "first-attack",
      title: "Into the Mountains",
      objectiveIds: ["attack-1"],
      guidance: "Defeat Mountain Bandits at Broken Pick Mine, near Sindergard.",
    },
    {
      id: "resupplying",
      title: "Sustain the Campaign",
      objectiveIds: ["reprovision"],
      guidance: "Return to Ragnar in Eldenvik with additional provisions.",
    },
    {
      id: "final-push",
      title: "The final push",
      objectiveIds: ["attack-2"],
      guidance: "Return to Broken Pick Mine and defeat the remaining bandits.",
    },
  ],
  journal: [
    "Check with Ragnar what to do next.",
    "Provision Ragnar's men for the attack.",
    "Defeat the bandits at their hideout in Ironridge.",
  ],
  rewards: {
    coins: 50_000,
    items: [
      {
        itemId: "shield-of-the-watch",
        quantity: 1,
      },
    ],
    experience: [
      { skillId: "attack", amount: 8_000 },
      { skillId: "strength", amount: 8_000 },
      { skillId: "defense", amount: 8_000 },
      { skillId: "constitution", amount: 16_000 },
    ],
  },
} satisfies QuestDefinition;
