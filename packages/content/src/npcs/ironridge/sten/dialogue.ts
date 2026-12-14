import type { DialogueDefinition } from "@glodvaka/domain";

export const stenDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "There is more to mining than swinging a pickaxe.",
      choices: [
        {
          text: "What makes a good miner?",
          nextNodeId: "conversation",
        },
        {
          text: "How should a new miner train?",
          nextNodeId: "mining",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "Knowing which rock is worth the effort. Arne in Frosthollow and I have argued about ore seams for longer than I care to admit.",
      choices: [
        {
          text: "What do you and Arne disagree on?",
          nextNodeId: "arne",
        },
        {
          text: "Why is coal so important here?",
          nextNodeId: "coal",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    mining: {
      text: "Start with rock you can work comfortably. A better pickaxe can make the job quicker, but it does not replace experience. Spend time learning before chasing the most valuable ore you have heard about.",
      choices: [
        {
          text: "What do you and Arne disagree on?",
          nextNodeId: "arne",
        },
        {
          text: "Why is coal so important here?",
          nextNodeId: "coal",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    arne: {
      text: "He swears a good prospector follows the character of the stone. I say he follows whatever stone happens to contain silver. We have each sent the other specimens that proved absolutely nothing.",
      choices: [
        {
          text: "Why is coal so important here?",
          nextNodeId: "coal",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    coal: {
      text: "A mine is only the beginning of a long chain of work. The smiths need fuel and the miners need tools. If you want to understand Ironridge, follow what leaves Blackstone Colliery and see how many people depend on it.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "May your next strike find good stone.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
