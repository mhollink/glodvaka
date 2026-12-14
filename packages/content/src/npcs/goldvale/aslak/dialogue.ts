import type { DialogueDefinition } from "@glodvaka/domain";

export const aslakDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You can learn a great deal about a village by looking at its grain stores.",
      choices: [
        {
          text: "How was the harvest?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Gorm is pleased with it, which is as close to a celebration as you will get from him. Astrid will be glad to hear it.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
