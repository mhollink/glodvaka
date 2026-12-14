import type { DialogueDefinition } from "@glodvaka/domain";

export const bodilDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A steady mill and a good harvest keep a village alive.",
      choices: [
        {
          text: "Where should I begin?",
          nextNodeId: "conversation",
        },
        {
          text: "Does Sunmead always have enough grain?",
          nextNodeId: "harvest",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "The wheat at Sunfield Farm is a fine start. Bring it to the mill before trying to bake anything at Eldenvik's hearth.",
      choices: [
        {
          text: "Why not take the wheat straight to the hearth?",
          nextNodeId: "flour",
        },
        {
          text: "Do you ever get tired of milling?",
          nextNodeId: "community",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    harvest: {
      text: "Most years. Gorm knows when to gather and Aslak knows who has grain to spare. A poor harvest is felt here before the rest of Goldvale notices, because the mill has less work and the sacks grow lighter.",
      choices: [
        {
          text: "Why not take the wheat straight to the hearth?",
          nextNodeId: "flour",
        },
        {
          text: "Do you ever get tired of milling?",
          nextNodeId: "community",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    flour: {
      text: "Inga is a patient woman, but even she cannot bake a whole stalk of wheat into a loaf. The mill turns the grain into flour. It is a small extra journey that makes the rest of the work possible.",
      choices: [
        {
          text: "Do you ever get tired of milling?",
          nextNodeId: "community",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    community: {
      text: "Often. Then I see a child carrying a fresh loaf, or hear that the watchmen have eaten well. Nobody sings songs about millers, but I suppose hungry people would make terrible singers anyway.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "May your sacks be full and your loaves light.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
