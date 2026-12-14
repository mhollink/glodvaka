import type { DialogueDefinition } from "@glodvaka/domain";

export const nannaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "People often throw away the very things I wish they would keep.",
      choices: [
        {
          text: "What do you collect?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Old fittings, worked stones and fragments that might help us understand how people once lived. Alva sometimes finds meaning in the smallest pieces.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
