import type { QuestDefinition } from "@glodvaka/domain";
import { chopBirch } from "../../activities/gathering/woodcutting/chop-birch";
import { birchLog } from "../../items/birch-log";
import { astrid } from "../../npcs/goldvale/astrid/npc";
import { eirikr } from "../../npcs/goldvale/eirik/npc";

export const theFirstHearth = {
  id: "a-warming-hearth",
  name: "A warming hearth",
  description:
    "Provide the hearth of Eldenvik with additional lumber to keep everyone warm.",
  startNpcId: astrid.id,
  completionNpcId: astrid.id,
  objectives: [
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
    coins: 1_400,
    experience: [{ skillId: "cooking", amount: 375 }],
  },
} satisfies QuestDefinition;
