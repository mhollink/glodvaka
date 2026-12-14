import type { DialogueDefinition } from "@glodvaka/domain";

export const halgrimDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A forge is a welcome sight when the rest of the world is frozen.",
      choices: [
        {
          text: "What do you forge?",
          nextNodeId: "conversation",
        },
        {
          text: "Is there much work in Vintergard?",
          nextNodeId: "forge-work",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Whatever will survive the cold. Metal and timber both have their limits, and I have learned to respect them.",
      choices: [
        {
          text: "Where does the metal come from?",
          nextNodeId: "metals",
        },
        {
          text: "What is your advice to an apprentice?",
          nextNodeId: "craft",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "forge-work": {
      text: "Always. A miner brings a damaged tool, a hunter needs a sound blade, and Ylva insists that her cooking gear is more important than either. I find it difficult to argue with someone responsible for my dinner.",
      choices: [
        {
          text: "Where does the metal come from?",
          nextNodeId: "metals",
        },
        {
          text: "What is your advice to an apprentice?",
          nextNodeId: "craft",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    metals: {
      text: "Winterdeep and Silverpeak have kept miners occupied for generations. Arne is worth speaking with if you are interested in the silver. He sees promise in stones most people would step over.",
      choices: [
        {
          text: "What is your advice to an apprentice?",
          nextNodeId: "craft",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    craft: {
      text: "Learn the ordinary work before attempting the impressive work. A well-made tool that sees daily use is worth more to its owner than an ornate blade left hanging on a wall.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Keep your tools in good order.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
