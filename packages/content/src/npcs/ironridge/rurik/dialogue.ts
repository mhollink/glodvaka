import type { DialogueDefinition } from "@glodvaka/domain";

export const rurikDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Every old wall is a question somebody forgot to answer.",
      choices: [
        {
          text: "What are you investigating?",
          nextNodeId: "conversation",
        },
        {
          text: "How do you study a ruin?",
          nextNodeId: "records",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "The stonework around the Forgotten Forge is unlike anything our smiths build today. I suspect its builders understood techniques we have lost.",
      choices: [
        {
          text: "What is unusual about the Forgotten Forge?",
          nextNodeId: "forge",
        },
        {
          text: "Who built these places?",
          nextNodeId: "ancestors",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    records: {
      text: "I compare stones, inscriptions and the stories people tell about them. Ketil is better at noticing the shape of a building; I am better at asking irritating questions about why it was built that way.",
      choices: [
        {
          text: "What is unusual about the Forgotten Forge?",
          nextNodeId: "forge",
        },
        {
          text: "Who built these places?",
          nextNodeId: "ancestors",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    forge: {
      text: "Some of the old masonry seems intended to bear more heat than an ordinary hearth could produce. That is an observation, not an explanation. I would like to know what they were trying to make.",
      choices: [
        {
          text: "Who built these places?",
          nextNodeId: "ancestors",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    ancestors: {
      text: "Some claim our own ancestors did, others speak of people who disappeared long before our settlements grew. Neither explanation tells me why such useful knowledge would be abandoned. That is the question I keep returning to.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Look closely at what others overlook.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
