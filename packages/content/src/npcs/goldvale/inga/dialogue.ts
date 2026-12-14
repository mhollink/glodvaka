import type { DialogueDefinition } from "@glodvaka/domain";

export const ingaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is always room for another loaf by the fire.",
      choices: [
        {
          text: "Where do you get your flour?",
          nextNodeId: "conversation",
        },
        {
          text: "What is it like working with Astrid?",
          nextNodeId: "hearth",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Bodil mills the grain in Sunmead. Good bread begins long before it reaches the hearth.",
      choices: [
        {
          text: "Is bread all you make?",
          nextNodeId: "food",
        },
        {
          text: "How did you learn to bake?",
          nextNodeId: "recipe",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    hearth: {
      text: "She remembers who likes the crust and who needs an extra portion. I remember how many loaves are left. Between the two of us, we usually manage to keep everyone fed.",
      choices: [
        {
          text: "Is bread all you make?",
          nextNodeId: "food",
        },
        {
          text: "How did you learn to bake?",
          nextNodeId: "recipe",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    food: {
      text: "It is the thing people ask for most. Hunters and fishermen bring their own catches when they can. A traveller should never underestimate the comfort of a properly prepared meal.",
      choices: [
        {
          text: "How did you learn to bake?",
          nextNodeId: "recipe",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    recipe: {
      text: "My first loaf was hard enough to prop open a door. Bodil assured me the flour was not to blame, so I tried again. Astrid ate the second loaf without a word of complaint, which was kinder than it sounds.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "There will be bread when you return.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
