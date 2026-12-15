import type { DialogueDefinition } from "@glodvaka/domain";

export const arneDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Silver has a way of making sensible people forget their sense.",
      choices: [
        {
          text: "Have you found anything unusual?",
          nextNodeId: "conversation",
        },
        {
          text: "What did Halgrim need to see?",
          nextNodeId: "silver-seam-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "silver-under-snow",
              status: "active",
            },
          ],
        },
        {
          text: "Halgrim has examined the sample.",
          nextNodeId: "silver-seam-settled",
          requirements: [{ kind: "quest-ready", questId: "silver-under-snow" }],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Some seams here are unlike those Sten describes in Ironridge. We compare notes whenever " +
        "someone makes the journey south.",
      choices: [
        {
          text: "What makes the silver here so unusual?",
          nextNodeId: "silver-seam",
          requirements: [
            {
              kind: "quest-status",
              questId: "silver-under-snow",
              status: "not-started",
            },
          ],
        },
        {
          text: "Are you still studying the seam?",
          nextNodeId: "silver-seam-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "silver-under-snow",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "May your next strike find a promising seam.",
      choices: [],
    },

    "silver-seam": {
      text:
        "See the fine bands in this piece? The stone changes colour across the seam. Sten will say I " +
        "have spent too long looking at silver, but I'd like to know whether the bands continue through" +
        " the rest of the deposit or whether I simply picked a fortunate specimen.",
      choices: [
        {
          text: "Would some more samples help settle it?",
          nextNodeId: "silver-seam-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "silver-seam-request": {
      text:
        "Mine twenty pieces of silver ore yourself here at Silverpeak, so we know where they came from." +
        " Then take five of them to Halgrim at Vintergard. He has spent enough years at a forge to tell" +
        " me if the metal behaves any differently.",
      choices: [
        {
          text: "I'll bring Halgrim a sample from this seam.",
          nextNodeId: "silver-seam-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "silver-under-snow",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "silver-under-snow" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "silver-seam-agreed": {
      text:
        "Excellent. Don't polish or sort the best-looking pieces out first; I want him to see what the " +
        "mine actually yields. Come back after he has examined the five pieces.",
      choices: [],
    },

    "silver-seam-advice": {
      text:
        "Five pieces of silver ore from the twenty you mine here. Finish gathering the sample at " +
        "Silverpeak first, then hand the five pieces to him at Vintergard.",
      choices: [
        {
          text: "Halgrim has examined the sample.",
          nextNodeId: "silver-seam-settled",
          requirements: [{ kind: "quest-ready", questId: "silver-under-snow" }],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "silver-seam-settled": {
      text:
        "Fine grain but no proof of anything older, he says? Fair enough. I can live with an " +
        "unremarkable answer when it comes from somebody who knows his work. I'll have to find another " +
        "reason to bother Sten with my letters.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "silver-under-snow" }],
    },

    "silver-seam-afterwards": {
      text:
        "Of course. A seam doesn't become uninteresting just because it refuses to prove your favourite" +
        " idea. Halgrim's opinion has given me a better place to start.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
