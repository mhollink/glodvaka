import type { DialogueDefinition } from "@glodvaka/domain";

export const sorenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You have come a long way to find an old man and a few trees.",
      choices: [
        {
          text: "Have you lived here long?",
          nextNodeId: "conversation",
        },
        {
          text: "Why live so far from a settlement?",
          nextNodeId: "hermit",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Long enough to remember paths that no longer exist. People speak as though Eldermoor has always looked this way. The forest remembers otherwise.",
      choices: [
        {
          text: "What happened to the old paths?",
          nextNodeId: "paths",
        },
        {
          text: "Do people ever visit you?",
          nextNodeId: "visitors",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    hermit: {
      text: "People ask the same questions in villages that they ask in forests, but in villages they expect quicker answers. Here I can watch a tree change through the seasons without anybody insisting it explain itself.",
      choices: [
        {
          text: "What happened to the old paths?",
          nextNodeId: "paths",
        },
        {
          text: "Do people ever visit you?",
          nextNodeId: "visitors",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    paths: {
      text: "Some became overgrown when people stopped walking them. Others seem to lead somewhere quite different from the places the old tales describe. Memory is an unreliable map, even for those of us who have carried it a long time.",
      choices: [
        {
          text: "Do people ever visit you?",
          nextNodeId: "visitors",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    visitors: {
      text: "Liv comes by when she is concerned about the woods. Sometimes a scholar arrives with a fragment of stone and asks me to recognise it. They are disappointed when I tell them that recognising a thing is not the same as understanding it.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Go well. The trees will be here when you return.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
