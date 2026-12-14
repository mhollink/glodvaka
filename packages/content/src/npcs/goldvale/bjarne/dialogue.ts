import type { DialogueDefinition } from "@glodvaka/domain";

export const bjarneDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "I once crossed the northern mountains with nothing but a sword and a sack of bread.",
      choices: [
        {
          text: "What was it like?",
          nextNodeId: "conversation",
        },
      ],
    },
    conversation: {
      text: "Cold enough to freeze the words in your mouth. Of course, the last time I told that story I had a cloak. Never let a good detail spoil a tale.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
