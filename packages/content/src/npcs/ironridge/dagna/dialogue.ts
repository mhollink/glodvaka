import type { DialogueDefinition } from "@glodvaka/domain";

export const dagnaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Fire rewards patience more often than force.",
      choices: [
        {
          text: "What do you do here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "I tend the kiln and teach the younger workers how to judge its heat. A steady fire is a skill, not an accident.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
