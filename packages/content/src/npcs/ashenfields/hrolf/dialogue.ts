import type { DialogueDefinition } from "@glodvaka/domain";

export const hrolfDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Speak softly here. Some visitors have come a long way to find peace.",
      choices: [
        {
          text: "What do people seek here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Remembrance, mostly. Some seek an explanation for the land's scars, but Vigdis teaches that not every question has an answer waiting for us.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
