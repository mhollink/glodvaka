import type { DialogueDefinition } from "@glodvaka/domain";

export const arnsteinDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Sort your gear before you depart. The wastes will not do it for you.",
      choices: [
        {
          text: "How should I prepare?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Carry enough food and choose equipment that suits the task. Leave anything unnecessary at the bank before you set out.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
