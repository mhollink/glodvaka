import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { theSerpentsHead } from "./002-the-serpents-head";

export const theGatheringStorm = {
  id: "the-gathering-storm",
  name: "The Gathering Storm",
  description:
    "Raiders are preparing increasingly ambitious attacks. Its time to take the fight to them.",
  questPoints: QuestWeight.Substantial,
  startNpcId: "knut",
  completionNpcId: "knut",
  requirements: [
    questComplete(theSerpentsHead),
    minimalSkillLevel("smithing", 16),
    minimalSkillLevel("woodworking", 20),
    minimalSkillLevel("cooking", 18),
    minimalSkillLevel("mining", 15),
    minimalSkillLevel("woodcutting", 15),
    minimalSkillLevel("fishing", 15),
    minimalSkillLevel("foraging", 10),
  ],
  objectives: [
    {
      id: "preparing",
      kind: "deliver-items",
      items: [
        { itemId: "iron-sword", quantity: 25 },
        { itemId: "reinforced-oak-shield", quantity: 15 },
        { itemId: "iron-arrow", quantity: 500 },
        { itemId: "coastal-fish-soup", quantity: 100 },
      ],
      npcId: "knut",
      description: "Prepare the settlement for an attack",
    },
    {
      id: "landing-1",
      kind: "kill-monsters",
      monsterId: "coastal-raider",
      quantity: 100,
      description: "Defeat 100 coastal raiders.",
    },
    {
      id: "landing-2",
      kind: "kill-monsters",
      monsterId: "raider-archer",
      quantity: 60,
      description: "Defeat 60 raider archers.",
    },
    {
      id: "landing-3",
      kind: "kill-monsters",
      monsterId: "raider-captain",
      quantity: 20,
      description: "Defeat 20 raider captains.",
    },
    {
      id: "manifest",
      kind: "deliver-items",
      items: [{ itemId: "raider-cargo-manifest", quantity: 1 }],
      description: "Return the raider cargo manifest to Knut.",
    },
  ],
  stages: [
    {
      id: "prepare",
      title: "Arming the Settlement",
      objectiveIds: ["preparing"],
      guidance: "Bring the requested materials to Knut in Skjoldvik.",
    },
    {
      id: "landing",
      title: "Break Their Advance",
      objectiveIds: ["landing-1", "landing-2"],
      guidance: "Defeat the Raiders at Raider's Landing",
    },
    {
      id: "manifest",
      title: "Sever the Command",
      objectiveIds: ["landing-3", "manifest"],
      guidance:
        "Fight the Raider Captain until the unique manifest drops, then bring it to Knut.",
    },
  ],
  journal: [
    "Prepare the settlements against the raiders",
    "Defeat the raiders near Havngard",
    "Return the raider cargo manifest to Knut.",
  ],
  rewards: {
    coins: 20_000,
    experience: [
      { skillId: "attack", amount: 4_000 },
      { skillId: "strength", amount: 4_000 },
      { skillId: "defense", amount: 4_000 },
      { skillId: "constitution", amount: 10_000 },
    ],
  },
} satisfies QuestDefinition;
