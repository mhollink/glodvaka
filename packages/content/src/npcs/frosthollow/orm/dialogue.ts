import type { DialogueDefinition } from "@glodvaka/domain";

export const ormDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is no shame in wearing an ugly cloak if it keeps you warm.",
      choices: [
        {
          text: "Where do your furs come from?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "From hunters who know the forests around Hrafnfell. The best trade is with people who understand what it costs to gather their goods.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
