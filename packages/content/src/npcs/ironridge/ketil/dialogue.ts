import type { DialogueDefinition } from "@glodvaka/domain";

export const ketilDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A broken pillar can tell you more than a whole book, if you study it long enough.",
      choices: [
        { text: "Who built these ruins?", nextNodeId: "conversation" },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "I have no certainty. Rurik and I compare the stonework with other sites, but the old builders " +
        "left us few easy answers.",
      choices: [{ text: "I will leave you to it.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Watch your step around the fallen stone.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
