import type { DialogueDefinition } from "@glodvaka/domain";

export const unrestlessDialogueNodes = {
  "draugar-watch": {
    text:
      "Vidar says these ancient warriors remember something of their training. I won't send my " +
      "people against such an enemy without suitable equipment. We need a hundred portions of " +
      "bear meat, twenty iron short swords, twenty iron mail shirts and twenty iron mail " +
      "leggings.",
    choices: [
      {
        text: "The food, swords and mail are ready.",
        nextNodeId: "draugar-watch-ready",
        requirements: [
          {
            kind: "quest-objective-ready",
            questId: "echoes-of-the-fallen",
            objectiveId: "provisions",
          },
        ],
        effects: [
          {
            kind: "complete-objective",
            questId: "echoes-of-the-fallen",
            objectiveId: "provisions",
          },
        ],
      },
      {
        text: "How should I prepare?",
        nextNodeId: "draugar-watch-advice",
      },
      {
        text: "There was something else I wanted to ask.",
        nextNodeId: "conversation",
      },
    ],
  },
  "draugar-watch-advice": {
    text:
      "Work good iron, and bring armour that covers both the body and legs. The bear meat must " +
      "be cooked. If you have not hunted bears before, make sure your own equipment can " +
      "withstand them.",
    choices: [
      {
        text: "There was something else I wanted to ask.",
        nextNodeId: "draugar-watch",
      },
      {
        text: "I'll return when I'm ready.",
        nextNodeId: "farewell",
      },
    ],
  },
  "draugar-watch-ready": {
    text:
      "That will see the men properly fed and armed. Now head to the Old Barrow. Take on two " +
      "hundred draugar, and watch for the burial stone Vidar described. I will see that the " +
      "watch is ready to defend the settlement.",
    choices: [
      {
        text: "I'll deal with the draugar and report to Vidar.",
        nextNodeId: "farewell",
      },
      {
        text: "There was something else I wanted to ask.",
        nextNodeId: "conversation",
      },
    ],
  },
} satisfies DialogueDefinition["nodes"];
