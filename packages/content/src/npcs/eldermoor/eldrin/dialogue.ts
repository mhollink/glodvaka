import type { DialogueDefinition } from "@glodvaka/domain";

export const eldrinDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There are parts of this place I know well and parts I barely understand.",
      choices: [
        {
          text: "Does the runeforge still work?",
          nextNodeId: "conversation",
        },
        {
          text: "How do you look after an old runeforge?",
          nextNodeId: "maintenance",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "I keep it in good order, but I would not claim to know everything its builders intended. Care is more useful than reckless curiosity.",
      choices: [
        {
          text: "What makes it different from an ordinary forge?",
          nextNodeId: "forge",
        },
        {
          text: "Who might understand it?",
          nextNodeId: "learning",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    maintenance: {
      text: "I keep its surfaces clean and record what changes I notice. I leave the unfamiliar parts alone. The older stones have survived people far more curious than me, and I would like them to survive me too.",
      choices: [
        {
          text: "What makes it different from an ordinary forge?",
          nextNodeId: "forge",
        },
        {
          text: "Who might understand it?",
          nextNodeId: "learning",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    forge: {
      text: "The arrangement of the stones seems unusually deliberate, and some bear markings that do not appear on ordinary smithing equipment. I can describe what I see, but I cannot tell you what the original craftspeople did here.",
      choices: [
        {
          text: "Who might understand it?",
          nextNodeId: "learning",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    learning: {
      text: "Alva studies the marks, Idun remembers traditions that others overlook, and Rannveig has seen similar work farther south. Perhaps none of us has enough information on our own.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Leave the old stones as you found them.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
