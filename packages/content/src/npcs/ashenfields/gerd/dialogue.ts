import type { DialogueDefinition } from "@glodvaka/domain";

export const gerdDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "A broken relic can be more interesting than an intact trinket.",
      choices: [
        { text: "What have you discovered?", nextNodeId: "conversation" },
        {
          text: "What did you want me to recover from the citadel?",
          nextNodeId: "citadel-records-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-scorched-record",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought back Vigdis's account of the seal.",
          nextNodeId: "citadel-records-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-scorched-record" },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Some objects show signs of tremendous heat, yet their markings remain clear. Rannveig thinks " +
        "they might help explain the region's past.",
      choices: [
        {
          text: "Alva's findings resemble old marks here. Have you found anything from the citadel?",
          nextNodeId: "citadel-records",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-scorched-record",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "the-sentinels-watch",
              status: "completed",
            },
          ],
        },
        {
          text: "Has the seal explained anything about the burning?",
          nextNodeId: "citadel-records-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-scorched-record",
              status: "completed",
            },
          ],
        },
        { text: "I will leave you to it.", nextNodeId: "farewell" },
      ],
    },

    farewell: {
      text: "Look closely. Even a damaged thing may have a story left in it.",
      choices: [],
    },

    "citadel-records": {
      text:
        "Some fragments seem to belong to records rather than ornaments. The Scorched Citadel may have " +
        "held accounts of the people who lived here before our settlements. Tyrvald has seen signs of " +
        "movement around the old places. I am interested in the evidence, but I would be an appalling " +
        "person to send into a guarded ruin.",
      choices: [
        {
          text: "What sort of evidence would you be looking for?",
          nextNodeId: "citadel-records-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "citadel-records-request": {
      text:
        "Clear twenty-five ashen warriors and twenty ashen marksmen from the citadel. Afterwards, " +
        "search their warlord for a seal. If you recover it, take it to Vigdis in Svartholt before " +
        "returning here. She remembers the stories of the burning; I can compare her account with what " +
        "the object itself tells us.",
      choices: [
        {
          text: "I'll look for the seal and let Vigdis examine it.",
          nextNodeId: "citadel-records-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "the-scorched-record",
              status: "not-started",
            },
            {
              kind: "quest-status",
              questId: "a-language-of-stone",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "the-sentinels-watch",
              status: "completed",
            },
          ],
          effects: [{ kind: "start-quest", questId: "the-scorched-record" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "citadel-records-agreed": {
      text:
        "Thank you. Start with the warriors and marksmen. A small object can change how we interpret a " +
        "great deal of history, but only if the person who finds it comes back to tell us where it came" +
        " from.",
      choices: [],
    },

    "citadel-records-advice": {
      text:
        "A seal, most likely held by the warlord. Clear the warriors and marksmen before searching for " +
        "it. Let Vigdis examine it once you recover it, then bring me her account rather than your " +
        "guess at its meaning.",
      choices: [
        {
          text: "Who guards the citadel?",
          nextNodeId: "citadel-records-citadel-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "the-scorched-record",
              stageId: "citadel",
            },
          ],
        },
        {
          text: "What should I do with the seal if I find it?",
          nextNodeId: "citadel-records-seal-guidance",
          requirements: [
            {
              kind: "quest-stage",
              questId: "the-scorched-record",
              stageId: "seal",
            },
          ],
        },
        {
          text: "I've brought back Vigdis's account of the seal.",
          nextNodeId: "citadel-records-settled",
          requirements: [
            { kind: "quest-ready", questId: "the-scorched-record" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "citadel-records-settled": {
      text:
        "A mark associated with an oath, but no proof that an oath was broken. That is exactly the " +
        "distinction I needed. I'll preserve her account as she gave it, without choosing between the " +
        "stories. We know one more thing than we did, and that is enough to justify the work.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "the-scorched-record" }],
    },

    "citadel-records-afterwards": {
      text:
        "It has made one possible account more interesting, not made it true. The object survived an " +
        "extraordinary heat. I will leave the question of what caused it open until we have something " +
        "firmer than a story to stand on.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },

    "citadel-records-citadel-guidance": {
      text:
        "The ashen warriors and marksmen. Twenty-five warriors and twenty marksmen before you go " +
        "looking for the warlord’s seal.",
      choices: [
        { text: "I understand.", nextNodeId: "citadel-records-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },

    "citadel-records-seal-guidance": {
      text:
        "Let Vigdis examine it in Svartholt. She knows the old accounts better than I do; return to me " +
        "with her interpretation.",
      choices: [
        { text: "I understand.", nextNodeId: "citadel-records-advice" },
        { text: "I will make ready.", nextNodeId: "farewell" },
      ],
    },
  },
} satisfies DialogueDefinition;
