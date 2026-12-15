import type { DialogueDefinition } from "@glodvaka/domain";

export const magnusDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "The sea has a long memory and a short temper.",
      choices: [
        {
          text: "Have you sailed beyond Westshore?",
          nextNodeId: "conversation",
        },
        {
          text: "Where should I take the sailors' accounts?",
          nextNodeId: "unlit-tower-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-grey-horizon",
              status: "active",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Far enough to see strange coastlines, though not far enough to call myself an explorer. Runa " +
        "in Havngard collects those stories.",
      choices: [
        {
          text: "Have the accounts of the distant coast ever agreed on anything?",
          nextNodeId: "unlit-tower",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-grey-horizon",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-tide-keeps-its-dead",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "the-coast-watch",
              status: "completed",
            },
          ],
        },
        {
          text: "Solveig has recorded Runa’s account. What now?",
          nextNodeId: "horizon-remembered",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-grey-horizon",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "May the wind be kind to you.",
      choices: [],
    },

    "unlit-tower": {
      text:
        "One man described a line of worked stones; another swore there was a tower. Both were tired, " +
        "and both told the story differently after a night in the tavern. Runa has kept the accounts " +
        "longer than I have, and she listens better than most captains.",
      choices: [
        {
          text: "Would it help to collect the accounts in one place?",
          nextNodeId: "unlit-tower-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "unlit-tower-questions": {
      text:
        "Perhaps. I have sailed far enough to know the sea doesn't end where our stories do. I have " +
        "also heard enough stories to know that seeing a coastline is not the same as knowing what lies" +
        " there.",
      choices: [
        {
          text: "I'll speak to Runa and pass on her account.",
          nextNodeId: "unlit-tower-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-grey-horizon",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-tide-keeps-its-dead",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "the-coast-watch",
              status: "completed",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "unlit-tower-request": {
      text:
        "It would. Speak to Runa in Havngard and ask what the crews actually agreed on. Then tell " +
        "Solveig here in Northport; she can add the details to the harbour records. We cannot chart a " +
        "place on the strength of a tavern tale, but we can decide what to ask the next crew that sees " +
        "it.",
      choices: [
        {
          text: "I'll hear Runa out and speak to Solveig.",
          nextNodeId: "unlit-tower-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "beyond-the-grey-horizon",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-tide-keeps-its-dead",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "the-coast-watch",
              status: "completed",
            },
          ],
        },
        {
          text: "Could there really be something beyond the grey horizon?",
          nextNodeId: "unlit-tower-questions",
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "unlit-tower-agreed": {
      text:
        "Good. Don't fill in the parts Runa can't explain. A map with a blank corner is better than a " +
        "handsome drawing of a place nobody has seen.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "beyond-the-grey-horizon" }],
    },

    "unlit-tower-advice": {
      text:
        "Runa in Havngard first, then Solveig in Northport. Let Solveig keep the record when you've " +
        "told her what Runa remembers.",
      choices: [
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "horizon-remembered": {
      text:
        "Solveig has the accounts now. The sea will still be there when the next crew is ready to go " +
        "looking. I would rather wait for another reliable observation than pretend we have a chart of " +
        "a place nobody can place on a map.",
      choices: [
        {
          text: "May the next voyage bring better news.",
          nextNodeId: "farewell",
        },
      ],
    },
  },
} satisfies DialogueDefinition;
