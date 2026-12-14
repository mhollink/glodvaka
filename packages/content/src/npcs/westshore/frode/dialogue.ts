import type { DialogueDefinition } from "@glodvaka/domain";

export const frodeDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The best part of fishing is having an excuse to sit still.",
      choices: [
        {
          text: "Why fish here rather than at sea?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "The river suits me. There is plenty to learn in one stretch of water without trying to master the whole coast.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
