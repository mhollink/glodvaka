import type { DialogueDefinition } from "@glodvaka/domain";

export const arvidDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The work begins with the living tree, not the finished plank.",
      choices: [
        { text: "Do you know Sigrid?", nextNodeId: "conversation" },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "We have traded timber for years. She understands that a good craftsperson should know where " +
        "their material comes from.",
      choices: [{ text: "I will leave you to it.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Treat the timber with care.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
