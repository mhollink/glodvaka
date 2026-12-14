import type { DialogueDefinition } from "@glodvaka/domain";

export const gunnarDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A weapon should be judged by its work, not its polish.",
      choices: [
        {
          text: "Do you know Torsten?",
          nextNodeId: "conversation",
        },
        {
          text: "Why did you settle in Sindergard?",
          nextNodeId: "smithing",
        },
        {
          text: "I'll leave you to it.",
          nextNodeId: "farewell",
        },
      ],
    },

    conversation: {
      text: "We learned from the same master. Torsten makes respectable tools, although I would never let him hear me say that.",
      choices: [
        {
          text: "What was your old master like?",
          nextNodeId: "master",
        },
        {
          text: "Who else makes good equipment?",
          nextNodeId: "other-smiths",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    smithing: {
      text: "The ores of Ironridge bring a smith plenty of work. More importantly, the people here judge me by whether the work holds up. Ragna catches mistakes I might otherwise miss, especially when it comes to armour.",
      choices: [
        {
          text: "What was your old master like?",
          nextNodeId: "master",
        },
        {
          text: "Who else makes good equipment?",
          nextNodeId: "other-smiths",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    master: {
      text: "He would place two finished pieces on a bench and ask which was ours. Torsten always recognised his own work. I always recognised the faults in mine. Neither answer impressed our master as much as we hoped.",
      choices: [
        {
          text: "Who else makes good equipment?",
          nextNodeId: "other-smiths",
        },
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    "other-smiths": {
      text: "Ivar works metals in Ashenfields that would challenge any of us. Torsten has a better understanding of what a new adventurer needs. A smith who cannot learn from another smith has probably stopped improving.",
      choices: [
        {
          text: "Thank you for your time.",
          nextNodeId: "farewell",
        },
      ],
    },

    farewell: {
      text: "Let your work speak for you.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
