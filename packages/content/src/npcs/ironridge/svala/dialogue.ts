import type { DialogueDefinition } from "@glodvaka/domain";

export const svalaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A tree can be stronger than it looks, or weaker than you hope.",
      choices: [
        {
          text: "What interests you about ironwood?",
          nextNodeId: "conversation",
        },
        {
          text: "What should I be looking for in the planks?",
          nextNodeId: "ironwood-grain-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "grain-of-the-mountain",
              status: "active",
            },
          ],
        },
        {
          text: "I've worked a sample of the ironwood.",
          nextNodeId: "ironwood-grain-settled",
          requirements: [
            { kind: "quest-ready", questId: "grain-of-the-mountain" },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Its grain makes it unlike the timber most people first learn to work. Sigrid in Greenhollow " +
        "would enjoy studying a good sample.",
      choices: [
        {
          text: "How do you tell good ironwood from bad?",
          nextNodeId: "ironwood-grain",
          requirements: [
            {
              kind: "quest-status",
              questId: "grain-of-the-mountain",
              status: "not-started",
            },
            { kind: "skill-level", skillId: "woodworking", level: 60 },
          ],
        },
        {
          text: "Does ironwood have much in common with elderwood?",
          nextNodeId: "ironwood-grain-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "grain-of-the-mountain",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Respect the grain, and the wood will serve you well.",
      choices: [],
    },

    "ironwood-grain": {
      text:
        "The grain is tight, but that doesn't make every piece of it good. A careless cut can spoil " +
        "timber that has taken a long time to grow. I can describe the difference all afternoon; you'll" +
        " learn more by working with a few pieces yourself.",
      choices: [
        {
          text: "Could I try working some ironwood?",
          nextNodeId: "ironwood-grain-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "ironwood-grain-request": {
      text:
        "Cut twenty logs and saw ten into planks. The Ironwood Grove is a good place to gather the " +
        "timber. You will need Woodworking level sixty for the planks. Look at the grain as you work " +
        "rather than simply counting how many boards the saw turns out.",
      choices: [
        {
          text: "I'll work the timber myself.",
          nextNodeId: "ironwood-grain-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "grain-of-the-mountain",
              status: "not-started",
            },
            { kind: "skill-level", skillId: "woodworking", level: 60 },
          ],
          effects: [{ kind: "start-quest", questId: "grain-of-the-mountain" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "ironwood-grain-agreed": {
      text:
        "Good. Leave yourself a few logs to compare with the finished boards. Sigrid would tell you " +
        "much the same thing: a good craftsperson knows the material in every form.",
      choices: [],
    },

    "ironwood-grain-advice": {
      text:
        "The tight grain and the way it holds its shape. Cut the twenty logs first, then saw ten planks" +
        " at a sawmill. Keep an unworked piece or two beside them if you can.",
      choices: [
        {
          text: "I've worked a sample of the ironwood.",
          nextNodeId: "ironwood-grain-settled",
          requirements: [
            { kind: "quest-ready", questId: "grain-of-the-mountain" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "ironwood-grain-settled": {
      text:
        "You've put enough time into it to know why I am fond of the stuff. Keep the timber. Arvid in " +
        "Myrheim studies other difficult woods; I think you'll enjoy comparing what he knows with what " +
        "you've learned here.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "grain-of-the-mountain" }],
    },

    "ironwood-grain-afterwards": {
      text:
        "Some things, certainly, but each tree has its own character. Ask Arvid rather than taking my " +
        "word for a wood I rarely work.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
