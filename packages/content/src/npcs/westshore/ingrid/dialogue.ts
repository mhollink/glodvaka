import type { DialogueDefinition } from "@glodvaka/domain";

export const ingridDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Take a seat if the road has worn you out.",
      choices: [
        {
          text: "Do you hear much news?",
          nextNodeId: "conversation",
        },
        {
          text: "Do you like keeping an inn?",
          nextNodeId: "inn",
        },
        {
          text: "Siv helped me find this locket. Is it yours?",
          nextNodeId: "locket-returned",
          requirements: [
            { kind: "quest-ready", questId: "borrowed-by-the-tide" },
          ],
          effects: [
            { kind: "complete-quest", questId: "borrowed-by-the-tide" },
          ],
        },
        {
          text: "How is your old locket?",
          nextNodeId: "locket-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "borrowed-by-the-tide",
              status: "completed",
            },
          ],
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "More than I can remember. Every sailor has a different account of the last storm, and none of them admits to being frightened.",
      choices: [
        {
          text: "What are people talking about lately?",
          nextNodeId: "news",
        },
        {
          text: "Does anyone ever tell a truthful tale?",
          nextNodeId: "custom",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    inn: {
      text: "Most days. I get to hear about places I may never visit, and I know which travellers prefer silence with their supper. The difficulty is convincing Magnus that other people also have stories worth telling.",
      choices: [
        {
          text: "What are people talking about lately?",
          nextNodeId: "news",
        },
        {
          text: "Does anyone ever tell a truthful tale?",
          nextNodeId: "custom",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    news: {
      text: "The raiders trouble those who make their living near the coast. Some blame the captains, some blame the traders, and some seem to blame everyone except the raiders. I try not to let such arguments spoil the evening.",
      choices: [
        {
          text: "Does anyone ever tell a truthful tale?",
          nextNodeId: "custom",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    custom: {
      text: "Of course. Usually the quiet person in the corner, after everyone else has finished talking. If you want the truth about a voyage, ask the person who had to clean up afterwards.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "There is always another story when you return.",
      choices: [],
    },
    "locket-returned": {
      text:
        "Oh! I thought the sea had taken it for good. My sister gave me that locket when I " +
        "first came to Northport. I lost the chain during a storm and never thought I'd see it " +
        "again. Thank you, truly. Tell Siv she can have supper here whenever she likes.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'm glad it found its way home.", nextNodeId: "farewell" },
      ],
    },
    "locket-afterwards": {
      text:
        "I've had the clasp mended and tucked it away somewhere safe. The next storm can take a " +
        "different thing, thank you very much.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
  },
} satisfies DialogueDefinition;
