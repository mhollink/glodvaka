import type { DialogueDefinition } from "@glodvaka/domain";

export const signyDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Even in Ashenfields, a hearth is more than a fire.",
      choices: [
        {
          text: "Who gathers here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Foragers and travellers mostly. Hervor brings news of what survives out in the scorched land, and we share what food we can.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
