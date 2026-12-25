import type { QuestDefinition } from "@glodvaka/domain";
import { questComplete } from "../quest-start-requirements";
import { theGatheringStorm } from "./003-the-gathering-storm";

export const noSaveHaven = {
  id: "no-save-haven",
  name: "No Save Haven",
  description: "Eradicate the remaining stronghold of organised banditry.",
  startNpcId: "knut",
  completionNpcId: "ragnar",
  requirements: [questComplete(theGatheringStorm)],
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
        { itemId: "steel-arrows", quantity: 500 },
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
    },
    {
      id: "getting-ready",
      title: "Provisioning the Expedition",
      objectiveIds: ["preparing"],
    },
    {
      id: "first-attack",
      title: "Into the Mountains",
      objectiveIds: ["attack-1"],
      guidance: "Fight the bandits at their own turn in Ironridge.",
    },
    {
      id: "resupplying",
      title: "Sustain the Campaign",
      objectiveIds: ["reprovision"],
      guidance: "Resupply Ragnar's men back in Eldenvik.",
    },
    {
      id: "final-push",
      title: "The final push",
      objectiveIds: ["attack-2"],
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
  },
} satisfies QuestDefinition;
