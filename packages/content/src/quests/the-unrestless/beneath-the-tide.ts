import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { whatTheSeaKeeps } from "./what-the-sea-keeps";

export const beneathTheTide = {
  id: "beneath-the-tide",
  name: "Beneath the Tide",
  description:
    "Aid Knut's coastal watch and recover a runestone from the drowned seers for Vidar.",
  questPoints: QuestWeight.Substantial,
  startNpcId: "knut",
  completionNpcId: "vidar",
  requirements: [
    questComplete(whatTheSeaKeeps),
    minimalSkillLevel("mining", 30),
    minimalSkillLevel("smithing", 32),
    minimalSkillLevel("woodworking", 35),
    minimalSkillLevel("fishing", 40),
    minimalSkillLevel("cooking", 40),
  ],
  objectives: [
    {
      id: "supplies",
      kind: "deliver-items",
      npcId: "knut",
      items: [
        { itemId: "cooked-salmon", quantity: 100 },
        { itemId: "steel-arrow", quantity: 200 },
        { itemId: "steel-long-sword", quantity: 20 },
      ],
      description: "Deliver food, arrows and swords to Knut.",
    },
    {
      id: "warriors",
      kind: "kill-monsters",
      monsterId: "drowned-warrior",
      quantity: 300,
      description: "Defeat 300 drowned warriors.",
    },
    {
      id: "seers",
      kind: "kill-monsters",
      monsterId: "drowned-seer",
      quantity: 100,
      description: "Defeat 100 drowned seers.",
    },
    {
      id: "runestone",
      kind: "deliver-items",
      npcId: "vidar",
      items: [{ itemId: "waterlogged-runestone", quantity: 1 }],
      description: "Deliver the Waterlogged Runestone to Vidar.",
    },
    {
      id: "findings",
      kind: "speak-to-npc",
      npcId: "vidar",
      description: "Discuss the markings on the runestone with Vidar.",
    },
  ],
  stages: [
    {
      id: "prepare-watch",
      title: "Prepare the Watch",
      objectiveIds: ["supplies"],
      guidance:
        "Deliver 100 cooked salmon, 200 steel arrows and 20 steel long swords to Knut in Skjoldvik.",
    },
    {
      id: "breaking-the-tide",
      title: "Breaking the Tide",
      objectiveIds: ["warriors", "seers"],
      guidance:
        "Defeat 300 drowned warriors and 100 drowned seers at the Drowned Barrow. Look for a Waterlogged Runestone among the seers.",
    },
    {
      id: "comparing-runes",
      title: "Comparing Rune Marks",
      objectiveIds: ["runestone"],
      guidance:
        "Bring the Waterlogged Runestone to Vidar in Oakridge. Continue hunting drowned seers if you have not found it.",
    },
    {
      id: "findings",
      title: "Comparing Findings",
      objectiveIds: ["findings"],
      guidance:
        "Discuss the similarities between the runestone and the burial rune fragment with Vidar.",
    },
  ],
  journal: [
    "Deliver 100 cooked salmon, 200 steel arrows and 20 steel long swords to Knut in Skjoldvik.",
    "Defeat 300 drowned warriors and 100 drowned seers at the Drowned Barrow. Look for a Waterlogged Runestone among the seers.",
    "Bring the Waterlogged Runestone to Vidar in Oakridge. Continue hunting drowned seers if you have not found it.",
    "Discuss the similarities between the runestone and the burial rune fragment with Vidar.",
  ],
  rewards: {
    coins: 65_000,
    experience: [
      { skillId: "attack", amount: 8_000 },
      { skillId: "strength", amount: 8_000 },
      { skillId: "defense", amount: 8_000 },
      { skillId: "constitution", amount: 12_000 },
      { skillId: "smithing", amount: 4_000 },
      { skillId: "cooking", amount: 3_000 },
      { skillId: "woodworking", amount: 2_000 },
    ],
  },
} satisfies QuestDefinition;
