import type { DialogueDefinition } from "@glodvaka/domain";

export const gerdDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A broken relic can be more interesting than an intact trinket.",
      choices: [
        { text: "What have you discovered?", nextNodeId: "conversation" },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Some objects show signs of tremendous heat, yet their markings remain clear. Rannveig thinks " +
        "they might help explain the region's past.",
      choices: [{ text: "I will leave you to it.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Look closely. Even a damaged thing may have a story left in it.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
