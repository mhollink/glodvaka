import type { DialogueDefinition } from "@glodvaka/domain";

export const runaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The tide brings back things people thought were lost.",
      choices: [
        {
          text: "What do sailors tell you?",
          nextNodeId: "conversation",
        },
        {
          text: "Do sailors have their own traditions?",
          nextNodeId: "customs",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Some speak of worked stone beneath unfamiliar waters. I cannot tell whether they have discovered something ancient or simply seen rocks through tired eyes.",
      choices: [
        {
          text: "What do they mean by worked stone?",
          nextNodeId: "submerged",
        },
        {
          text: "Have you heard of the Drowned Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    customs: {
      text: "Some leave a small token at Havngard before departure. Others touch the same stone whenever they return. I do not insist that everyone share the same beliefs; I am simply pleased when they come home.",
      choices: [
        {
          text: "What do they mean by worked stone?",
          nextNodeId: "submerged",
        },
        {
          text: "Have you heard of the Drowned Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    submerged: {
      text: "They describe regular shapes and lines that seem too deliberate to be natural. Yet two sailors describing the same place rarely agree on what they saw. I collect the accounts rather than decide which one is true.",
      choices: [
        {
          text: "Have you heard of the Drowned Barrow?",
          nextNodeId: "barrow",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    barrow: {
      text: "People speak of it in quieter voices than they use for ordinary wrecks. There are stories of graves near the water, but whether they belong to the same history as the distant stones is something I cannot say.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "May the tide bring you home.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
