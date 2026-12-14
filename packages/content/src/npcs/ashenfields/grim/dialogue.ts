import type { DialogueDefinition } from "@glodvaka/domain";

export const grimDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You would be surprised what lives in water others will not go near.",
      choices: [
        {
          text: "What can you catch here?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Eldorm, if you have the patience and skill. The fish are as well adapted to this land as the people who chose to stay.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
