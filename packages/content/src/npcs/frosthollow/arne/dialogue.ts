import type { DialogueDefinition } from "@glodvaka/domain";

export const arneDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Silver has a way of making sensible people forget their sense.",
      choices: [
        {
          text: "Have you found anything unusual?",
          nextNodeId: "conversation",
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Some seams here are unlike those Sten describes in Ironridge. We compare notes whenever " +
        "someone makes the journey south.",
      choices: [{ text: "I will leave you to it.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "May your next strike find a promising seam.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
