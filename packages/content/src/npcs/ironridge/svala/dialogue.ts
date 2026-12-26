import type { DialogueDefinition } from "@glodvaka/domain";

export const svalaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A tree can be stronger than it looks, or weaker than you hope.",
      choices: [
        {
          text: "What interests you about ironwood?",
          nextNodeId: "conversation",
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Its grain makes it unlike the timber most people first learn to work. Sigrid in Greenhollow " +
        "would enjoy studying a good sample.",
      choices: [{ text: "I will leave you to it.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Respect the grain, and the wood will serve you well.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
