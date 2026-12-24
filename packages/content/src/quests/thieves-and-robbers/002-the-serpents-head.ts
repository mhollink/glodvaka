import type { QuestDefinition } from "@glodvaka/domain";
import { questComplete } from "../quest-start-requirements";
import { honourAmongThieves } from "./001-honour-among-thieves";

export const theSerpentsHead = {
  id: "the-serpents-head",
  name: "The Serpents Head",
  description: "Confront the outlaw leader and discover the wider threat.",
  startNpcId: "ragnar",
  completionNpcId: "ragnar",
  requirements: [questComplete(honourAmongThieves)],
  objectives: [
    {
      id: "prepare",
      kind: "deliver-items",
      npcId: "ragnar",
      items: [
        { itemId: "cowhide", quantity: 25 },
        { itemId: "brass-ingot", quantity: 20 },
        { itemId: "bilberry-bread", quantity: 30 },
      ],
      description: "Preparing the patrol",
    },
    {
      id: "dispatch",
      kind: "deliver-items",
      items: [{ itemId: "outlaw-dispatch", quantity: 1 }],
      description: "Return the sealed outlaw dispatch to Ragnar.",
    },
  ],
  stages: [
    {
      id: "preparing",
      title: "Preparing for the Hunt",
      objectiveIds: ["prepare"],
    },
    {
      id: "dispatch",
      title: "An End to His Reign",
      objectiveIds: ["dispatch"],
      guidance:
        "Defeat the Outlaw Leader until his unique sealed dispatch drops, then return it to Ragnar.",
    },
  ],
  journal: [
    "Supply the local watch for their patrols",
    "Defeat the outlaw leaders",
    "Return the sealed outlaw dispatch to Ragnar.",
  ],
  rewards: {
    coins: 7_500,
    items: [], // TODO: Add a fun gift on completion, special weapon around tier 2.5 or something else to help the player
    experience: [{ skillId: "strength", amount: 2400 }],
  },
} satisfies QuestDefinition;
