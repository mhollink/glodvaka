import type { DialogueDefinition } from "@glodvaka/domain";

export const haldorDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A heavy pack is a poor companion on a long road.",
      choices: [
        {
          text: "What do you trade in?",
          nextNodeId: "conversation",
        },
        {
          text: "What should I take on the road?",
          nextNodeId: "packing",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Mostly provisions and travelling gear. Arnulf in Ravnvik has a knack for finding goods that are worth carrying all the way inland.",
      choices: [
        {
          text: "Have you ever lost anything valuable?",
          nextNodeId: "old-pack",
        },
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    packing: {
      text: "Depends on what you mean to do. Take food if you expect trouble, and leave room for whatever you intend to bring home. I've seen people walk to a mine with a pack so full they could scarcely bring back a handful of ore.",
      choices: [
        {
          text: "Have you ever lost anything valuable?",
          nextNodeId: "old-pack",
        },
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "old-pack": {
      text: "A buckle broke on the road to Sunmead. I spent an afternoon gathering my belongings out of a ditch, while a goat made off with my supper. Since then I check every stitch before leaving town.",
      choices: [
        {
          text: "Is travelling between settlements worthwhile?",
          nextNodeId: "trade-routes",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "trade-routes": {
      text: "Certainly, provided you have a reason to go. Arnulf understands the coast better than I do, while I know which inland villages need supplies. A merchant who knows only one market knows only half his business.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Safe travels. Mind the buckles.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
