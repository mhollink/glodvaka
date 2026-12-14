import type { DialogueDefinition } from "@glodvaka/domain";

export const gudrunDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A good fire and a little patience turn a catch into provisions.",
      choices: [
        {
          text: "Why smoke fish?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Fresh fish is wonderful by the shore, but travellers need food that will endure a long journey. Thora in Skarnfell appreciates the difference.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
