import type { DialogueDefinition } from "@glodvaka/domain";

export const eydisDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Even good timber can be ruined by careless storage.",
      choices: [
        {
          text: "Why sort the wood?",
          nextNodeId: "conversation",
        },
        {
          text: "Why is timber important to Myrheim?",
          nextNodeId: "woodland",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Different pieces suit different tasks. Arvid would rather spend an extra hour choosing the right material than waste a day working the wrong one.",
      choices: [
        {
          text: "Do you trade with other regions?",
          nextNodeId: "stock",
        },
        {
          text: "Are you ever worried about the forest?",
          nextNodeId: "forest",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    woodland: {
      text: "It gives people work, connects us to the other settlements and teaches us to look carefully at the woods. Arvid will tell you which part of a log is suitable for a job, even when I would rather move on to the next stack.",
      choices: [
        {
          text: "Do you trade with other regions?",
          nextNodeId: "stock",
        },
        {
          text: "Are you ever worried about the forest?",
          nextNodeId: "forest",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    stock: {
      text: "Sigrid and Arvid have exchanged timber and advice for years. What is common here can be hard to find elsewhere. It is easy to forget that when the same trees stand outside your door every morning.",
      choices: [
        {
          text: "Are you ever worried about the forest?",
          nextNodeId: "forest",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    forest: {
      text: "Of course. Liv reminds us that not every part of it is ours to disturb. We may know the uses of its timber, but that does not mean we know everything that lives among the trees.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Take care among the trees.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
