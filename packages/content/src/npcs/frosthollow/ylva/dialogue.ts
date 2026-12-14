import type { DialogueDefinition } from "@glodvaka/domain";

export const ylvaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Come closer to the hearth. There is no prize for shivering in silence.",
      choices: [
        {
          text: "Who comes here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Miners, hunters and people who have lost their way. Even Halgrim leaves his forge now and then to share a meal.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
