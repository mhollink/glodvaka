import type { DialogueDefinition } from "@glodvaka/domain";

export const sigridDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text:
        "If you have brought timber, set it down gently. " +
        "Good wood deserves better than being dragged through the mud.",
      choices: [
        {
          text: "What happens at the sawmill?",
          nextNodeId: "sawmill",
        },
        {
          text: "Tell me about the forests.",
          nextNodeId: "forest",
        },
      ],
    },

    sawmill: {
      text:
        "We turn logs into useful timber. Each tree grows differently, " +
        "and the cut matters just as much as the wood itself. " +
        "Eirik would complain for a week if I sent him poor stock.",
      choices: [
        {
          text: "Who is Eirik?",
          nextNodeId: "eirik",
        },
        {
          text: "How can I learn woodcutting?",
          nextNodeId: "woodcutting",
        },
      ],
    },

    eirik: {
      text:
        "He is the toolmaker in Oakridge. He turns our timber into things people can " +
        "actually carry and use. Torsten supplies the metal; I supply the wood; " +
        "Eirik makes sure the pieces belong together.",
      choices: [
        {
          text: "How can I learn woodcutting?",
          nextNodeId: "woodcutting",
        },
        {
          text: "I should pay him a visit.",
          nextNodeId: "farewell",
        },
      ],
    },

    woodcutting: {
      text:
        "Begin with trees you can manage and a tool suited to the work. " +
        "When your pack fills, plan where to take the timber. " +
        "We have no bank in Oakridge, so good planning saves many wasted steps.",
      choices: [
        {
          text: "Where can I store it?",
          nextNodeId: "banking",
        },
        {
          text: "Are there other forests worth visiting?",
          nextNodeId: "eldenmoor",
        },
      ],
    },

    banking: {
      text:
        "Eldenvik and Sunmead both have banks. Decide whether you want to store your logs or " +
        "work them here first. The best route depends on what you intend to do with the wood.",
      choices: [
        {
          text: "What happens at the sawmill?",
          nextNodeId: "sawmill",
        },
        {
          text: "That makes sense.",
          nextNodeId: "farewell",
        },
      ],
    },

    forest: {
      text:
        "Goldvale’s woods have fed our hearths and sheltered our homes for generations. " +
        "But the forest has its own life. Lately even the animals seem uneasy, " +
        "and some paths feel strangely quiet.",
      choices: [
        {
          text: "Are there other forests worth visiting?",
          nextNodeId: "eldenmoor",
        },
      ],
    },

    eldenmoor: {
      text:
        "The trees of Eldenmoor are older and stranger than ours. Travellers speak of " +
        "forests that feel almost watchful. I would love to examine their timber, " +
        "but I would not venture there unprepared.",
      choices: [
        {
          text: "Perhaps I will bring you some one day.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Take care of your tools, and take only what you need.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
