import type { DialogueDefinition } from "@glodvaka/domain";

export const ivarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The southern fires have taught me more than any master could.",
      choices: [
        {
          text: "What makes these metals unusual?",
          nextNodeId: "conversation",
        },
        {
          text: "Why work in Muspelgard?",
          nextNodeId: "forge",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "They demand care and judgement, just as ordinary metals do, but they leave even less room for mistakes. Gunnar would enjoy the challenge.",
      choices: [
        {
          text: "What is the hardest lesson in metalworking?",
          nextNodeId: "metals",
        },
        {
          text: "Do you work with Rannveig?",
          nextNodeId: "runeforge",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    forge: {
      text: "The land provides materials that draw curious craftspeople from far away. Brandr and I sometimes discuss tools until neither of us remembers why the conversation started. It is a good place for someone who enjoys a difficult problem.",
      choices: [
        {
          text: "What is the hardest lesson in metalworking?",
          nextNodeId: "metals",
        },
        {
          text: "Do you work with Rannveig?",
          nextNodeId: "runeforge",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    metals: {
      text: "Knowing when you are ready for the next material. A difficult ore does not become easier because you have admired it for a long time. Gunnar understands that better than most smiths I know.",
      choices: [
        {
          text: "Do you work with Rannveig?",
          nextNodeId: "runeforge",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    runeforge: {
      text: "We speak often. I understand the ordinary work of metal, while she studies the old markings. Sometimes I recognise the shape of an object she shows me, but that does not mean I understand its purpose.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Make something worth the effort.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
