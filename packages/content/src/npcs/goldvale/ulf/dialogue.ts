import type { DialogueDefinition } from "@glodvaka/domain";

export const ulfDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Stone does not forgive a careless hand.",
      choices: [
        {
          text: "What do you do with the stone?",
          nextNodeId: "conversation",
        },
        {
          text: "Ragnhild sent me with word of your pickaxe order.",
          nextNodeId: "pickaxe-order",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-stronger-hand",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the four iron pickaxes.",
          nextNodeId: "pickaxe-delivered",
          requirements: [{ kind: "quest-ready", questId: "a-stronger-hand" }],
          effects: [{ kind: "complete-quest", questId: "a-stronger-hand" }],
        },
        {
          text: "Are the new tools holding up?",
          nextNodeId: "pickaxe-after",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-stronger-hand",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },
    conversation: {
      text: "Some is used for hearths and foundations. Other pieces go to the smiths; they always find a use for sturdy materials.",
      choices: [],
    },
    "pickaxe-order": {
      text:
        "Four iron pickaxes for the new crew. Ragnhild has chosen oak handles, has she? Good. " +
        "I'd rather have a tool that will survive a day's work than one that looks pretty on a " +
        "shelf.",
      choices: [
        {
          text: "They are ready. Here are all four.",
          nextNodeId: "pickaxe-delivered",
          requirements: [{ kind: "quest-ready", questId: "a-stronger-hand" }],
          effects: [{ kind: "complete-quest", questId: "a-stronger-hand" }],
        },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'll return when I'm ready.", nextNodeId: "farewell" },
      ],
    },
    "pickaxe-delivered": {
      text:
        "Sound heads and good handles. Tell Ragnhild the quarry is pleased, and that I'll " +
        "mention her work to Torsten. Keep a pickaxe for yourself; good iron is worth having in " +
        "your own hands.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
        { text: "I'll put the spare to good use.", nextNodeId: "farewell" },
      ],
    },
    "pickaxe-after": {
      text:
        "No cracked heads or loose handles. That's a compliment in a quarry. Ragnhild should be " +
        "proud.",
      choices: [
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },
    farewell: {
      text: "Safe travels.",
      choices: [],
    },
  },
} satisfies DialogueDefinition;
