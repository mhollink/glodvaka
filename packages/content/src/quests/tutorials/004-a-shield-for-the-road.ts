import type { QuestDefinition } from "@glodvaka/domain";
import { smithBrassHelmet } from "../../activities/production/smithing/smith-brass-helmet";
import { smithBrassSword } from "../../activities/production/smithing/smith-brass-sword";
import { craftBirchShield } from "../../activities/production/woodworking/craft-birch-shield";
import { birchShield } from "../../items/birch-shield";
import { brassHelmet } from "../../items/brass-helmet";
import { brassSword } from "../../items/brass-sword";
import { chicken } from "../../monsters/chicken";
import { minimalSkillLevel, questComplete } from "../quest-start-requirements";
import { toolsOfTheTrade } from "./003-tools-of-the-trade";

export const aShieldForTheRoad = {
  id: "a-shield-for-the-road",
  name: "A Shield for the Road",
  description:
    "Learn to make your own weapon and armour before testing them in the field.",
  startNpcId: "torsten",
  completionNpcId: "torsten",
  requirements: [
    questComplete(toolsOfTheTrade),
    minimalSkillLevel("smithing", 4),
    minimalSkillLevel("woodworking", 5),
  ],
  objectives: [
    {
      id: "forge-1",
      kind: "produce-items",
      activityId: smithBrassSword.id,
      itemId: brassSword.id,
      quantity: 1,
      description: "Forge a brass sword.",
    },
    {
      id: "forge-2",
      kind: "produce-items",
      activityId: smithBrassHelmet.id,
      itemId: brassHelmet.id,
      quantity: 1,
      description: "Forge a brass open helm.",
    },
    {
      id: "shield",
      kind: "produce-items",
      activityId: craftBirchShield.id,
      itemId: birchShield.id,
      quantity: 1,
      description: "Craft a birch shield.",
    },
    {
      id: "practice",
      kind: "kill-monsters",
      monsterId: chicken.id,
      quantity: 10,
      description: "Defeat 10 chickens.",
    },
  ],
  stages: [
    {
      id: "forge",
      title: "At the anvil",
      objectiveIds: ["forge-1", "forge-2"],
      guidance:
        "Use Riverbend's forge. Brass swords require Smithing 2 and open helms require Smithing 4.",
    },
    {
      id: "shield",
      title: "A shield of your own",
      objectiveIds: ["shield"],
      guidance:
        "Saw birch planks and craft the shield at Oakridge's workshop (Woodworking 5).",
    },
    {
      id: "practice",
      title: "First sparring",
      objectiveIds: ["practice"],
      guidance:
        "Equip at a bank if you meet the equipment requirements, then fight chickens at Sunfield Farm.",
    },
  ],
  journal: [
    "Forge a brass sword.",
    "Forge a brass open helm.",
    "Craft a birch shield.",
    "Defeat 10 chickens.",
  ],
  rewards: {
    experience: [
      { skillId: "smithing", amount: 225 },
      { skillId: "attack", amount: 450 },
      { skillId: "defense", amount: 450 },
    ],
  },
} satisfies QuestDefinition;
