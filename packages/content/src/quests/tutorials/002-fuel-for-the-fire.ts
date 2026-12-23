import type { QuestDefinition } from "@glodvaka/domain";
import { chopBirch } from "../../activities/gathering/woodcutting/chop-birch";
import { birchLog } from "../../items/birch-log";
import { astrid } from "../../npcs/goldvale/astrid/npc";
import { edda } from "../../npcs/goldvale/edda/npc";
import { eirikr } from "../../npcs/goldvale/eirik/npc";
import { questComplete } from "../quest-start-requirements";
import { theFirstHearth } from "./001-the-first-hearth";

export const fuelForTheFire = {
  id: "fuel-for-the-fire",
  name: "Fuel for the fire",
  description:
    "Provide the hearth of Eldenvik with additional lumber to keep everyone warm and fed.",
  startNpcId: astrid.id,
  completionNpcId: astrid.id,
  requirements: [questComplete(theFirstHearth)],
  objectives: [
    {
      id: "helping-hand",
      kind: "speak-to-npc",
      npcId: edda.id,
      description: "Speak Edda in the Oakridge woods",
    },
    {
      id: "first-tools",
      kind: "speak-to-npc",
      npcId: eirikr.id,
      description: "Speak Eirikr in Oakridge",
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
      guidance: "Speak with Edda in Oakridge woods; Tell her Astrid sent you.",
    },
    {
      id: "getting-ready",
      title: "Your first tools",
      objectiveIds: ["first-tools"],
      guidance:
        "Eirikr will get you started with your first tools to get you started cutting wood.",
    },
    {
      id: "getting-timber",
      title: "Collecting the lumber",
      objectiveIds: ["gather-timber"],
      guidance:
        "You can equip the hatched at the bank, the closest bank from Oakridge is in Eldenvik",
    },
    {
      id: "delivering-timber",
      title: "Adding fuel to the fire",
      objectiveIds: ["deliver-timber"],
    },
  ],
  journal: ["Bring 30 bread to Astrid in Eldenvik."],
  rewards: {
    coins: 700,
    experience: [{ skillId: "woodcutting", amount: 375 }],
  },
} satisfies QuestDefinition;
