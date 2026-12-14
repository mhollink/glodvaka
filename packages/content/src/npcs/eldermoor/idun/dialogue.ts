import type { DialogueDefinition } from "@glodvaka/domain";

export const idunDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Not everything worth remembering was written down.",
      choices: [
        {
          text: "What are the old ways?",
          nextNodeId: "conversation",
        },
        {
          text: "Why preserve customs whose meaning is lost?",
          nextNodeId: "traditions",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Offerings, stories and promises passed from one generation to the next. Some customs outlived their meaning; others may still matter more than we know.",
      choices: [
        {
          text: "Are offerings meant to earn the gods' favour?",
          nextNodeId: "offerings",
        },
        {
          text: "Do the scholars agree with you?",
          nextNodeId: "records",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    traditions: {
      text: "Because they tell us how people once understood their responsibilities. I would not keep a custom merely because it is old, but I would not discard one before asking what it meant to those who practised it.",
      choices: [
        {
          text: "Are offerings meant to earn the gods' favour?",
          nextNodeId: "offerings",
        },
        {
          text: "Do the scholars agree with you?",
          nextNodeId: "records",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    offerings: {
      text: "Some people believe so. My grandmother thought they were a way of remembering that what we receive is not ours alone. I suspect she would have had little patience for someone treating an altar like a merchant's stall.",
      choices: [
        {
          text: "Do the scholars agree with you?",
          nextNodeId: "records",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    records: {
      text: "Alva prefers inscriptions she can compare; I prefer stories that have survived in people's memories. We often disagree about what counts as evidence, but I am grateful that she takes the time to listen.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Remember the kindnesses you have received.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
