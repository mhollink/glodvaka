import type { DialogueDefinition } from "@glodvaka/domain";

export const arnulfDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Everything has a price, though not everything is worth paying for.",
      choices: [
        {
          text: "Do you know any inland traders?",
          nextNodeId: "conversation",
        },
        {
          text: "What makes Ravnvik a good place for trade?",
          nextNodeId: "market",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Haldor has a good eye for useful gear. He knows what travellers actually need, rather than what merchants wish they would buy.",
      choices: [
        {
          text: "How do you judge what something is worth?",
          nextNodeId: "value",
        },
        {
          text: "How did you meet Haldor?",
          nextNodeId: "haldor",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    market: {
      text: "People arrive from different settlements with different needs. Alfhild is particularly good at remembering who came looking for what. I would lose half my customers if she did not remind me to listen before speaking.",
      choices: [
        {
          text: "How do you judge what something is worth?",
          nextNodeId: "value",
        },
        {
          text: "How did you meet Haldor?",
          nextNodeId: "haldor",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    value: {
      text: "A good price depends on more than rarity. Food is worth a great deal to someone far from home, and a fine blade is less useful if its owner cannot wield it. Ask what problem a purchase solves.",
      choices: [
        {
          text: "How did you meet Haldor?",
          nextNodeId: "haldor",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    haldor: {
      text: "He bought supplies from me and returned with a list of everything I could have packed better. I expected never to see him again. Instead he became one of the few travellers whose judgement I trust.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "May your purchases prove useful.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
