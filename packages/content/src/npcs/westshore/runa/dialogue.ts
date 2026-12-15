import type { DialogueDefinition } from "@glodvaka/domain";

export const runaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The tide brings back things people thought were lost.",
      choices: [
        { text: "What do sailors tell you?", nextNodeId: "conversation" },
        {
          text: "Do sailors have their own traditions?",
          nextNodeId: "customs",
        },
        {
          text: "What did people see near the Drowned Barrow?",
          nextNodeId: "drowned-offerings-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-tide-keeps-its-dead",
              status: "active",
            },
          ],
        },
        {
          text: "I've dealt with the drowned warriors and seers.",
          nextNodeId: "drowned-offerings-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-tide-keeps-its-dead" },
          ],
        },
        {
          text: "Magnus wondered which sailors' stories about the far coast agreed.",
          nextNodeId: "tower-without-light-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "tales",
            },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Some speak of worked stone beneath unfamiliar waters. I cannot tell whether they have " +
        "discovered something ancient or simply seen rocks through tired eyes.",
      choices: [
        { text: "What do they mean by worked stone?", nextNodeId: "submerged" },
        { text: "Have you heard of the Drowned Barrow?", nextNodeId: "barrow" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    customs: {
      text:
        "Some leave a small token at Havngard before departure. Others touch the same stone whenever " +
        "they return. I do not insist that everyone share the same beliefs; I am simply pleased when " +
        "they come home.",
      choices: [
        { text: "What do they mean by worked stone?", nextNodeId: "submerged" },
        { text: "Have you heard of the Drowned Barrow?", nextNodeId: "barrow" },
        {
          text: "Astrid's people once made offerings at a barrow. Is it much the same here?",
          nextNodeId: "drowned-offerings",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-tide-keeps-its-dead",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    submerged: {
      text:
        "They describe regular shapes and lines that seem too deliberate to be natural. Yet two sailors" +
        " describing the same place rarely agree on what they saw. I collect the accounts rather than " +
        "decide which one is true.",
      choices: [
        { text: "Have you heard of the Drowned Barrow?", nextNodeId: "barrow" },
        {
          text: "Magnus wondered which sailors' stories about the far coast agreed.",
          nextNodeId: "tower-without-light-discussion",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "tales",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    barrow: {
      text:
        "People speak of it in quieter voices than they use for ordinary wrecks. There are stories of " +
        "graves near the water, but whether they belong to the same history as the distant stones is " +
        "something I cannot say.",
      choices: [
        {
          text: "Have the dead there begun to trouble the living?",
          nextNodeId: "drowned-offerings",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-tide-keeps-its-dead",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
          ],
        },
        {
          text: "Do you think the dead at the barrow have found peace?",
          nextNodeId: "drowned-offerings-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-tide-keeps-its-dead",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "May the tide bring you home.",
      choices: [],
    },

    "drowned-offerings": {
      text:
        "We remember those who never came home. Some leave a token, others speak a name over the water." +
        " Lately, people near the Drowned Barrow have seen things that make them afraid to visit at " +
        "all. The dead have enough sorrow without driving the living away from their memories.",
      choices: [
        {
          text: "Is there a way to make it safer?",
          nextNodeId: "drowned-offerings-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "drowned-offerings-request": {
      text:
        "Deal with twenty of the drowned warriors, then ten of the drowned seers. They are the ones " +
        "people speak of most quietly. The Drowned Barrow is not a place to seek adventure for its own " +
        "sake. Come back when you've confronted both, and leave the offerings where they lie.",
      choices: [
        {
          text: "I'll try to make the barrow safer.",
          nextNodeId: "drowned-offerings-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-tide-keeps-its-dead",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-forgotten-barrow",
              status: "completed",
            },
          ],
          effects: [
            { kind: "start-quest", questId: "the-tide-keeps-its-dead" },
          ],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "drowned-offerings-agreed": {
      text:
        "Take care. I ask you to protect those who come to remember, not to decide what the dead " +
        "deserve. There is a difference.",
      choices: [],
    },

    "drowned-offerings-advice": {
      text:
        "Warriors first, and stranger figures farther among the graves. Deal with the warriors before " +
        "the ten seers. I hope that, once they are less of a threat, the living can visit without fear.",
      choices: [
        {
          text: "I've dealt with the drowned warriors and seers.",
          nextNodeId: "drowned-offerings-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-tide-keeps-its-dead" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "drowned-offerings-settled": {
      text:
        "Thank you. People may feel able to go there again. I still wonder what links the barrow to the" +
        " stones sailors describe beyond our coast. Magnus has heard some of those accounts as well. " +
        "For now it is enough that a family can remember someone without being afraid.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-tide-keeps-its-dead" }],
    },

    "drowned-offerings-afterwards": {
      text:
        "I wouldn't claim that. But the living have a little peace, and that is something we can " +
        "actually see. Leave the other question open for a while.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "tower-without-light-discussion": {
      text:
        "Very few of them, when it comes to the shapes of the stones. One sailor drew a circle on my " +
        "table with his finger; another insisted there was a straight wall. Yet there is something that" +
        " appears in more than one account that I cannot explain away quite so easily.",
      choices: [
        {
          text: "What did they both remember?",
          nextNodeId: "tower-without-light-heard",
          requirements: [
            {
              kind: "quest-objective-ready",
              questId: "beyond-the-grey-horizon",
              objectiveId: "tales",
            },
          ],
          effects: [
            {
              kind: "complete-objective",
              questId: "beyond-the-grey-horizon",
              objectiveId: "tales",
            },
          ],
        },
        { text: "Let us discuss it another time.", nextNodeId: "farewell" },
      ],
    },

    "tower-without-light-heard": {
      text:
        "An unlit tower. Neither could say whether it stood on an island or a headland, and neither " +
        "agreed on the shape of the stones nearby. That is all I can tell you without adding details of" +
        " my own. If Solveig records it, let her record the uncertainty as well.",
      choices: [
        {
          text: "I'll make sure her account includes that.",
          nextNodeId: "farewell",
        },
      ],
    },
  },
} satisfies DialogueDefinition;
