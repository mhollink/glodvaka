import type { DialogueDefinition } from "@glodvaka/domain";

export const jorunnDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Aegir says the bad batches teach us more than the good ones.",
      choices: [
        {
          text: "What have you learned?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "That a small change in an ingredient can alter everything. I keep notes now, which is much cheaper than trusting my memory.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
