import type { DialogueDefinition } from "@glodvaka/domain";

export const linnDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Look beneath the leaves. The woods hide their smaller treasures well.",
      choices: [
        {
          text: "What do you look for?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Fungi, mostly, and signs that tell me where they might grow. Yrsa and I often compare what we have found.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
