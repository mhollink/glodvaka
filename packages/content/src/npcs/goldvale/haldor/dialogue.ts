import type { DialogueDefinition } from "@glodvaka/domain";

export const haldorDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A heavy pack is a poor companion on a long road.",
      choices: [
        {
          text: "What do you trade in?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Mostly provisions and travelling gear. Arnulf in Ravnvik has a knack for finding goods that are worth carrying all the way inland.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
