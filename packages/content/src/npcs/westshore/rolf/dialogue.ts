import type { DialogueDefinition } from "@glodvaka/domain";

export const rolfDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The sea does not reward a fisherman for boasting.",
      choices: [
        {
          text: "Do you know Leif?",
          nextNodeId: "conversation",
        },
        {
          text: "Why do you fish along the coast?",
          nextNodeId: "coast",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "We used to fish these waters together. He chose the quiet rivers of Goldvale, and I chose to stay where the waves keep me company.",
      choices: [
        {
          text: "What was Leif like at sea?",
          nextNodeId: "leif-story",
        },
        {
          text: "What do you do with your catch?",
          nextNodeId: "catch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    coast: {
      text: "The sea changes constantly. I can come to the same stretch of shore every day and still learn something new. Leif says he prefers the reliability of his river, but I think he misses the salt air a little.",
      choices: [
        {
          text: "What was Leif like at sea?",
          nextNodeId: "leif-story",
        },
        {
          text: "What do you do with your catch?",
          nextNodeId: "catch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "leif-story": {
      text: "Careful, which is an excellent quality in a companion and an exhausting quality in someone who checks every knot you tie. I still use one of the knots he taught me, though you need not tell him that.",
      choices: [
        {
          text: "What do you do with your catch?",
          nextNodeId: "catch",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    catch: {
      text: "Whatever I cannot use myself is welcome in Fiskeby. Roald knows his smokehouse well. A fisherman who takes pride in the catch should also care what becomes of it after it leaves the water.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Tell Leif the fish here are bigger.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
