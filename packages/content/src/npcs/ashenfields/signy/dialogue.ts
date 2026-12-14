import type { DialogueDefinition } from "@glodvaka/domain";

export const signyDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Even in Ashenfields, a hearth is more than a fire.",
      choices: [
        {
          text: "Who gathers here?",
          nextNodeId: "conversation",
        },
        {
          text: "Isn't it already hot enough here?",
          nextNodeId: "hearth",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Foragers and travellers mostly. Hervor brings news of what survives out in the scorched land, and we share what food we can.",
      choices: [
        {
          text: "What has Hervor told you?",
          nextNodeId: "hervor",
        },
        {
          text: "Why did you choose Reykdal?",
          nextNodeId: "settlers",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    hearth: {
      text: "A hearth is not just for warmth. People need a place to prepare food, share news and sit down without watching the road. I have met travellers who understand that only after a few days in the wastes.",
      choices: [
        {
          text: "What has Hervor told you?",
          nextNodeId: "hervor",
        },
        {
          text: "Why did you choose Reykdal?",
          nextNodeId: "settlers",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    hervor: {
      text: "She says there is more life in Ashenfields than most travellers bother to notice. I believe her, though I leave the unfamiliar things she finds to those who understand them. I have quite enough work feeding people with what I know.",
      choices: [
        {
          text: "Why did you choose Reykdal?",
          nextNodeId: "settlers",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    settlers: {
      text: "I came to help a relative and intended to leave once the work was done. Then a neighbour needed help, and then another. At some point I stopped speaking of Reykdal as a place I was visiting.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Eat well before you leave us.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
