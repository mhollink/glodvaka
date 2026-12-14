import type { DialogueDefinition } from "@glodvaka/domain";

export const ragnarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "If you are heading beyond the farms, make sure your weapon is ready.",
      choices: [
        {
          text: "What threatens Goldvale?",
          nextNodeId: "conversation",
        },
        {
          text: "How should I prepare for a fight?",
          nextNodeId: "preparation",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Wolves trouble the roads, and outlaws prey on isolated travellers. Torsten can help you with equipment before you set out.",
      choices: [
        {
          text: "Why are there outlaws in Goldvale?",
          nextNodeId: "road-watch",
        },
        {
          text: "Have you served outside Goldvale?",
          nextNodeId: "knut",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    preparation: {
      text: "Start with an opponent you can handle. A good meal and suitable equipment are worth more than bravado. If you spend all your food surviving a fight, consider training somewhere less dangerous before returning.",
      choices: [
        {
          text: "Why are there outlaws in Goldvale?",
          nextNodeId: "road-watch",
        },
        {
          text: "Have you served outside Goldvale?",
          nextNodeId: "knut",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "road-watch": {
      text: "Not all of them were born thieves. Some came here looking for work, others looking to escape old quarrels. Whatever brought them here, threatening the farmers is something I cannot overlook.",
      choices: [
        {
          text: "Have you served outside Goldvale?",
          nextNodeId: "knut",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    knut: {
      text: "Knut and I once kept watch together near the coast. He could spot a sail before anyone else, but somehow never saw his turn to clean the cooking pot. I hear he commands the shields at Skjoldvik now.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Keep your wits about you out there.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
