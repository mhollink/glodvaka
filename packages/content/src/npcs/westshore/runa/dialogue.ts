import type { DialogueDefinition } from "@glodvaka/domain";

export const runaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The tide brings back things people thought were lost.",
      choices: [
        {
          text: "What do sailors tell you?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Some speak of worked stone beneath unfamiliar waters. I cannot tell whether they have discovered something ancient or simply seen rocks through tired eyes.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
