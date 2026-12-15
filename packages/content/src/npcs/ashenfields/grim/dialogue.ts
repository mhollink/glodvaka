import type { DialogueDefinition } from "@glodvaka/domain";

export const grimDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "You would be surprised what lives in water others will not go near.",
      choices: [
        { text: "What can you catch here?", nextNodeId: "conversation" },
        {
          text: "What should I do with the eldorm I catch?",
          nextNodeId: "smouldering-catch-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "fish-beneath-the-cinders",
              status: "active",
            },
          ],
        },
        {
          text: "I've caught and cooked the eldorm.",
          nextNodeId: "smouldering-catch-settled",
          requirements: [
            { kind: "quest-ready", questId: "fish-beneath-the-cinders" },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Eldorm, if you have the patience and skill. The fish are as well adapted to this land as the " +
        "people who chose to stay.",
      choices: [
        {
          text: "How do you prepare something that lives in water like this?",
          nextNodeId: "smouldering-catch",
          requirements: [
            {
              kind: "quest-status",
              questId: "fish-beneath-the-cinders",
              status: "not-started",
            },
            { kind: "skill-level", skillId: "cooking", level: 75 },
          ],
        },
        {
          text: "Do you ever wonder how the eldorm survive here?",
          nextNodeId: "smouldering-catch-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "fish-beneath-the-cinders",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Good fishing. Mind where you stand.",
      choices: [],
    },

    "smouldering-catch": {
      text:
        "Eldorm are like the people here: they have grown used to conditions others wouldn't choose. " +
        "That doesn't make them easy to catch or cook. I had a fellow spend half a day on the pools, " +
        "then spoil his catch at the hearth. He said the fish were to blame, naturally.",
      choices: [
        {
          text: "Would you show me how to work with them?",
          nextNodeId: "smouldering-catch-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "smouldering-catch-request": {
      text:
        "Catch fifteen eldorm in the Smouldering Pools, then cook ten at a hearth. You'll need Fishing " +
        "and Cooking level seventy-five to make it worthwhile. Keep the fish. I don't need a learned " +
        "explanation of why they live here; a good supper is explanation enough for me today.",
      choices: [
        {
          text: "I'll catch and prepare them myself.",
          nextNodeId: "smouldering-catch-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "fish-beneath-the-cinders",
              status: "not-started",
            },
            { kind: "skill-level", skillId: "cooking", level: 75 },
          ],
          effects: [
            { kind: "start-quest", questId: "fish-beneath-the-cinders" },
          ],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "smouldering-catch-agreed": {
      text:
        "Good. You can learn something about the pools while you're waiting for a bite. Once the " +
        "fifteen are caught, don't waste them by getting impatient at the hearth.",
      choices: [],
    },

    "smouldering-catch-advice": {
      text:
        "Catch fifteen here first. Then cook ten at a hearth, with the skill these fish demand. Keep " +
        "them afterwards; a meal that you worked for tends to taste rather better.",
      choices: [
        {
          text: "I've caught and cooked the eldorm.",
          nextNodeId: "smouldering-catch-settled",
          requirements: [
            { kind: "quest-ready", questId: "fish-beneath-the-cinders" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "smouldering-catch-settled": {
      text:
        "There you are, then. A fish from a place people insist nothing ought to live, and a perfectly " +
        "good meal to show for it. Keep the rest. The pools have taught you something that a great many" +
        " passing travellers never notice.",
      choices: [],
      onEnter: [
        { kind: "complete-quest", questId: "fish-beneath-the-cinders" },
      ],
    },

    "smouldering-catch-afterwards": {
      text:
        "Frequently. But wondering about it has never landed me a fish. I leave the explanations to " +
        "people better at them than I am.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
