import type { DialogueDefinition } from "@glodvaka/domain";

export const alvaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A familiar mark in an unfamiliar place is always worth a second look.",
      choices: [
        {
          text: "What are you studying?",
          nextNodeId: "conversation",
        },
        {
          text: "How do you compare the markings?",
          nextNodeId: "research",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Rannveig in Muspelgard has described marks strikingly similar to those found here. Vidar in Goldvale may have another piece of the puzzle.",
      choices: [
        {
          text: "What has Rannveig found?",
          nextNodeId: "letters",
        },
        {
          text: "Could the marks be magical?",
          nextNodeId: "magic",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    research: {
      text: "I draw them as faithfully as I can, including the places where they are damaged. A missing line may matter as much as a clear one. Then I compare drawings from different places without assuming the marks have the same meaning.",
      choices: [
        {
          text: "What has Rannveig found?",
          nextNodeId: "letters",
        },
        {
          text: "Could the marks be magical?",
          nextNodeId: "magic",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    letters: {
      text: "She describes recurring forms near old stonework in Ashenfields. We agree that some resemble the forms in Eldermoor, but that is as far as our agreement goes. I would rather leave a question open than settle it with a guess.",
      choices: [
        {
          text: "Could the marks be magical?",
          nextNodeId: "magic",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    magic: {
      text: "Perhaps, but the word magic can conceal a great deal of ignorance. A mark might be a record, a warning or part of something we no longer understand. Vidar would tell you much the same thing.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Keep your questions, even when answers are scarce.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
