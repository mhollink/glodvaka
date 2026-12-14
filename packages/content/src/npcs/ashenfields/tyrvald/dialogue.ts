import type { DialogueDefinition } from "@glodvaka/domain";

export const tyrvaldDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is nothing here for a traveller who seeks an easy road.",
      choices: [
        {
          text: "Why do you remain here?",
          nextNodeId: "conversation",
        },
        {
          text: "Do you ever tire of standing watch?",
          nextNodeId: "solitude",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Freydis and I once travelled together. We learned that some discoveries are better watched than pursued, and I have not forgotten that lesson.",
      choices: [
        {
          text: "What did you and Freydis discover?",
          nextNodeId: "expedition",
        },
        {
          text: "What are you watching for?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    solitude: {
      text: "Often. Silence becomes less agreeable once you have had enough of it. I still prefer it to crowds asking when I intend to return. Some days I think Freydis would have been right to insist I go home.",
      choices: [
        {
          text: "What did you and Freydis discover?",
          nextNodeId: "expedition",
        },
        {
          text: "What are you watching for?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    expedition: {
      text: "An old place that did not fit the accounts we had been given. We disagreed about what it meant and whether to pursue the matter. I learned that wanting an answer is not the same as being ready for one.",
      choices: [
        {
          text: "What are you watching for?",
          nextNodeId: "watch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    watch: {
      text: "Changes, mostly. Things people insist are permanent sometimes prove otherwise. I have no grand revelation to offer a traveller, only the advice to take the dangers farther into the wastes seriously.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Keep moving, and do not stray without reason.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
