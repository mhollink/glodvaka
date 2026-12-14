import type { DialogueDefinition } from "@glodvaka/domain";

export const ylvaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Come closer to the hearth. There is no prize for shivering in silence.",
      choices: [
        {
          text: "Who comes here?",
          nextNodeId: "conversation",
        },
        {
          text: "Why keep the hearth burning?",
          nextNodeId: "hearth",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Miners, hunters and people who have lost their way. Even Halgrim leaves his forge now and then to share a meal.",
      choices: [
        {
          text: "What do the miners talk about?",
          nextNodeId: "miners",
        },
        {
          text: "What do you eat in the north?",
          nextNodeId: "food",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    hearth: {
      text: "A stranger can arrive at any hour, and in Frosthollow it is a poor time to discover that nobody has kept a fire. My mother used to say that hospitality begins before a guest knocks.",
      choices: [
        {
          text: "What do the miners talk about?",
          nextNodeId: "miners",
        },
        {
          text: "What do you eat in the north?",
          nextNodeId: "food",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    miners: {
      text: "Mostly who found the better seam and who has the worse foreman. Occasionally one of them falls quiet and tells us about a friend who never came home. Those are the evenings I remember.",
      choices: [
        {
          text: "What do you eat in the north?",
          nextNodeId: "food",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    food: {
      text: "Whatever keeps us going and can be spared. The fish smokers in Skeldvik do fine work, and the hunters bring what they find. A hot meal tastes particularly good when you have been dreaming of it for half a day.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "There is a place by the fire if you need it.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
