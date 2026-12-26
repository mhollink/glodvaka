import type { DialogueDefinition } from "@glodvaka/domain";

export const livDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You are a guest in these woods, even if nobody is here to welcome you.",
      choices: [
        {
          text: "What should travellers remember?",
          nextNodeId: "conversation",
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Take what you need and pay attention to your surroundings. Some places in Eldermoor have stood" +
        " untouched for very good reasons.",
      choices: [{ text: "I will leave you to it.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Stay on the paths you know.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
