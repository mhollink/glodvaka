import type { DialogueDefinition } from "@glodvaka/domain";

export const hildaDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Sit a while if you wish. The wind has told me all its stories already.",
      choices: [
        { text: "What stories do you remember?", nextNodeId: "conversation" },
        { text: "Who taught you these stories?", nextNodeId: "storytelling" },
        {
          text: "What did the verse say about the token?",
          nextNodeId: "court-token-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "active",
            },
          ],
        },
        {
          text: "I found this token among the frost wraiths.",
          nextNodeId: "court-token-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-king-without-a-name" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "There are songs about a king who ruled from a throne of ice. Nobody agrees whether he was a " +
        "man, a jotunn or merely a warning.",
      choices: [
        { text: "What happened to the king?", nextNodeId: "king" },
        {
          text: "Do you believe the stories about jotnar?",
          nextNodeId: "jotunn",
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    storytelling: {
      text:
        "My mother told them when we could not sleep through the wind. She changed the ending depending" +
        " on whether we had been good that day. I learned early that a storyteller holds a great deal " +
        "of power.",
      choices: [
        { text: "What happened to the king?", nextNodeId: "king" },
        {
          text: "Do you believe the stories about jotnar?",
          nextNodeId: "jotunn",
        },
        {
          text: "Sigurd told me about the wraiths. Do the old songs mention them?",
          nextNodeId: "court-token",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-white-silence",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    king: {
      text:
        "In one song his people deserted him. In another he turned away every guest until winter itself" +
        " was his only companion. I suspect they are different ways of warning against the same sort of" +
        " ruler.",
      choices: [
        {
          text: "Do you believe the stories about jotnar?",
          nextNodeId: "jotunn",
        },
        {
          text: "Do the songs agree on anything the king left behind?",
          nextNodeId: "court-token",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-white-silence",
              status: "completed",
            },
          ],
        },
        {
          text: "Have you changed the song since seeing the token?",
          nextNodeId: "court-token-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    jotunn: {
      text:
        "Belief is not the same as certainty. There are things in Frosthollow that would make even a " +
        "sensible person reach for a legend. Whether the old songs describe them accurately is another " +
        "matter.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "May the wind have kinder stories for you.",
      choices: [],
    },

    "court-token": {
      text:
        "One singer calls him a protector, another a tyrant. Neither gives him the same name. But there" +
        " is a verse about an attendant carrying a token of the court into the winter dark. That small " +
        "detail has survived in more than one version.",
      choices: [
        {
          text: "Could the token still exist?",
          nextNodeId: "court-token-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "court-token-questions": {
      text:
        "That is entirely possible. A story about a ruler usually tells us something about the person " +
        "who told it, even when it tells us very little about the ruler. Keep that in mind if you find " +
        "the token.",
      choices: [
        {
          text: "I'll look for the token and keep an open mind.",
          nextNodeId: "court-token-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-white-silence",
              status: "completed",
            },
          ],
        },
        { text: "I should think about that first.", nextNodeId: "farewell" },
      ],
    },

    "court-token-request": {
      text:
        "Perhaps. Look among the frost wraiths at Winterfang Cavern. If you recover a token with the " +
        "old court's marks, bring it to me. I can compare it with the verses. Please don't take the " +
        "songs as a promise that it will be found easily.",
      choices: [
        {
          text: "I'll look for the token.",
          nextNodeId: "court-token-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-king-without-a-name",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "the-white-silence",
              status: "completed",
            },
          ],
        },
        {
          text: "What if the songs were written by his enemies?",
          nextNodeId: "court-token-questions",
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "court-token-agreed": {
      text:
        "Come back with what you find, not what you think the songs want you to find. I would rather " +
        "learn that I was mistaken than teach the next generation a convenient lie.",
      choices: [],
      onEnter: [{ kind: "start-quest", questId: "the-king-without-a-name" }],
    },

    "court-token-advice": {
      text:
        "An attendant carried it into the winter dark. That is why I suggested the frost wraiths, not " +
        "the throne itself. If you find the token, bring it here; we can compare the marks together.",
      choices: [
        {
          text: "I found this token among the frost wraiths.",
          nextNodeId: "court-token-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-king-without-a-name" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "court-token-settled": {
      text:
        "Let me hold it a moment. That shape appears in two of the old verses. It tells us there was a " +
        "court, but it does not give the king a name or tell us whether he deserved the songs. Freydis " +
        "should know what we have found before anyone ventures to the throne.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-king-without-a-name" }],
    },

    "court-token-afterwards": {
      text:
        "No. I have added a note about the token to my account of it. Songs belong to the people who " +
        "remember them; evidence belongs alongside them, not in place of them.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
