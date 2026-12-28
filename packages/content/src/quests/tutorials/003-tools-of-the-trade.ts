import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { makeBrassIngots } from "../../activities/production/smithing/make-brass-ingots";
import { smithBrassAxe } from "../../activities/production/smithing/smith-brass-axe";
import { smithBrassPickaxe } from "../../activities/production/smithing/smith-brass-pickaxe";
import { craftBirchHandle } from "../../activities/production/woodworking/craft-birch-handle";
import { birchHandle } from "../../items/birch-handle";
import { brassAxe } from "../../items/brass-axe";
import { brassIngot } from "../../items/brass-ingot";
import { brassPickaxe } from "../../items/brass-pickaxe";
import { questComplete } from "../quest-start-requirements";
import { fuelForTheFire } from "./002-fuel-for-the-fire";

export const toolsOfTheTrade: QuestDefinition = {
  id: "tools-of-the-trade",
  name: "Tools of the Trade",
  description:
    "Learn the crafts behind a reliable pair of gathering tools with Eirikr's guidance.",
  questPoints: QuestWeight.Standard,
  startNpcId: "eirikr",
  completionNpcId: "eirikr",
  requirements: [questComplete(fuelForTheFire)],
  objectives: [
    {
      id: "craft-handles",
      kind: "produce-items",
      description: "Craft 2 birch handles.",
      activityId: craftBirchHandle.id,
      itemId: birchHandle.id,
      quantity: 2,
    },
    {
      id: "make-brass",
      kind: "produce-items",
      description: "Smelt 4 brass ingots.",
      activityId: makeBrassIngots.id,
      itemId: brassIngot.id,
      quantity: 4,
    },
    {
      id: "make-pickaxe",
      kind: "produce-items",
      description: "Create a Brass Pickaxe.",
      activityId: smithBrassPickaxe.id,
      itemId: brassPickaxe.id,
      quantity: 1,
    },
    {
      id: "make-hatchet",
      kind: "produce-items",
      description: "Create a Brass Hatchet.",
      activityId: smithBrassAxe.id,
      itemId: brassAxe.id,
      quantity: 1,
    },
  ],
  stages: [
    {
      id: "handles",
      title: "Preparing the handles",
      objectiveIds: ["craft-handles"],
      guidance:
        "Cut birch logs, saw them into planks at Oakridge and shape two handles at its workshop.",
    },
    {
      id: "metal",
      title: "Working the metal",
      objectiveIds: ["make-brass"],
      guidance:
        "Equip your worn pickaxe at a bank, mine copper and zinc at the Copper Mine, then smelt brass at Riverbend's forge. " +
        "Each ingot requires two copper ore and one zinc ore. " +
        "You will need Smithing level 3 to forge your tools, " +
        "so consider making extra ingots while you are here.",
    },
    {
      id: "tools",
      title: "Forging your tools",
      objectiveIds: ["make-pickaxe", "make-hatchet"],
      guidance:
        "Forge both tools using the handles and ingots. Smelt extra ingots if you still need Smithing level 3. " +
        "Both tools are yours to keep.",
    },
  ],
  journal: [
    "Eirikr gives you a worn pickaxe. Equip it at a bank before mining.",
    "Craft two birch handles in Oakridge.",
    "Smelt at least four brass ingots and reach Smithing level 3.",
    "Forge a brass pickaxe and a brass hatchet in Riverbend.",
  ],
  rewards: {
    items: [{ itemId: "worn-pickaxe", quantity: 1, givenDuringQuest: true }],
    experience: [
      { skillId: "woodworking", amount: 700 },
      { skillId: "smithing", amount: 700 },
    ],
  },
} satisfies QuestDefinition;
