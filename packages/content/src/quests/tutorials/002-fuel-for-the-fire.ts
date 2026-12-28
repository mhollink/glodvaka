import { type QuestDefinition, QuestWeight } from "@glodvaka/domain";
import { chopBirch } from "../../activities/gathering/woodcutting/chop-birch";
import { birchLog } from "../../items/birch-log";
import { questComplete } from "../quest-start-requirements";
import { theFirstHearth } from "./001-the-first-hearth";

export const fuelForTheFire = {
  id: "fuel-for-the-fire",
  name: "Fuel for the Fire",
  description:
    "Provide the hearth of Eldenvik with additional lumber to keep everyone warm and fed.",
  questPoints: QuestWeight.Minor,
  startNpcId: "astrid",
  completionNpcId: "astrid",
  requirements: [questComplete(theFirstHearth)],
  objectives: [
    {
      id: "helping-hand",
      kind: "speak-to-npc",
      npcId: "edda",
      description: "Speak with Edda in Oakridge Woods.",
    },
    {
      id: "first-tools",
      kind: "speak-to-npc",
      npcId: "eirikr",
      description: "Speak with Eirikr in Oakridge about a hatchet.",
    },
    {
      id: "gather-timber",
      kind: "gather-items",
      itemId: birchLog.id,
      activityId: chopBirch.id,
      quantity: 50,
      description: "Collect 50 birch logs from Oakridge Woods",
    },
    {
      id: "deliver-timber",
      kind: "deliver-items",
      items: [{ itemId: birchLog.id, quantity: 50 }],
      description: "Deliver the lumber to Astrid in Eldenvik",
    },
  ],
  stages: [
    {
      id: "helping-hands",
      title: "Lending a hand",
      objectiveIds: ["helping-hand"],
      guidance:
        "Speak with Edda in Oakridge Woods and tell her Astrid sent you.",
    },
    {
      id: "getting-ready",
      title: "Your first tools",
      objectiveIds: ["first-tools"],
      guidance:
        "Eirikr in Oakridge can spare a worn hatchet to get you started.",
    },
    {
      id: "getting-timber",
      title: "Collecting the lumber",
      objectiveIds: ["gather-timber"],
      guidance:
        "Equip your hatchet at a bank, then cut 50 birch logs in Oakridge Woods. Eldenvik has a bank.",
    },
    {
      id: "delivering-timber",
      title: "Adding fuel to the fire",
      objectiveIds: ["deliver-timber"],
    },
  ],
  journal: [
    "Speak with Edda in Oakridge Woods.",
    "Obtain a hatchet from Eirikr in Oakridge.",
    "Gather 50 birch logs and deliver them to Astrid in Eldenvik.",
  ],
  rewards: {
    coins: 700,
    items: [{ itemId: "worn-hatchet", quantity: 1, givenDuringQuest: true }],
    experience: [{ skillId: "woodcutting", amount: 375 }],
  },
} satisfies QuestDefinition;
