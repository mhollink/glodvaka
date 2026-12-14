import type { DialogueDefinition } from "@glodvaka/domain";

export const svanhildDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "We did not settle here because the land was kind to us.",
      choices: [
        {
          text: "Why did people settle here?",
          nextNodeId: "conversation",
        },
        {
          text: "How do people live in Ashenfields?",
          nextNodeId: "community",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Some came for the minerals, some for shelter from troubles elsewhere. In time they built a home in a place others thought impossible to inhabit.",
      choices: [
        {
          text: "Do you remember the first settlers?",
          nextNodeId: "settlers",
        },
        {
          text: "Was Ashenfields always like this?",
          nextNodeId: "burning",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    community: {
      text: "With careful preparation and a willingness to share. Redfen keeps supplies, Reykdal welcomes weary travellers, and the craftspeople give us reasons to stay. No settlement here can afford to think it needs nobody else.",
      choices: [
        {
          text: "Do you remember the first settlers?",
          nextNodeId: "settlers",
        },
        {
          text: "Was Ashenfields always like this?",
          nextNodeId: "burning",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    settlers: {
      text: "Not the first, no. My grandfather remembered a handful of families who argued about whether to stay through their first difficult season. By the time he told me the story, everyone claimed their own family had been the one to insist on staying.",
      choices: [
        {
          text: "Was Ashenfields always like this?",
          nextNodeId: "burning",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    burning: {
      text: "The oldest stories disagree. Some describe land that looked quite different; others speak as though ash has always been here. Gerd collects remnants of the past, while Vigdis keeps the stories that people still tell.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "May you find good company on the road.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
