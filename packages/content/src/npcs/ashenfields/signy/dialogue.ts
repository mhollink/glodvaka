import type { DialogueDefinition } from "@glodvaka/domain";

export const signyDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Even in Ashenfields, a hearth is more than a fire.",
      choices: [
        { text: "Who gathers here?", nextNodeId: "conversation" },
        { text: "Isn't it already hot enough here?", nextNodeId: "hearth" },
        {
          text: "Which ingredients are you waiting for?",
          nextNodeId: "ashland-supper-advice",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-meal-from-the-ash",
              status: "active",
            },
          ],
        },
        {
          text: "I've brought the ashcaps and the pork.",
          nextNodeId: "ashland-supper-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-meal-from-the-ash" },
          ],
        },
        { text: "I'll leave you to it.", nextNodeId: "farewell" },
      ],
    },

    conversation: {
      text:
        "Foragers and travellers mostly. Hervor brings news of what survives out in the scorched land, " +
        "and we share what food we can.",
      choices: [
        { text: "What has Hervor told you?", nextNodeId: "hervor" },
        { text: "Why did you choose Reykdal?", nextNodeId: "settlers" },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    hearth: {
      text:
        "A hearth is not just for warmth. People need a place to prepare food, share news and sit down " +
        "without watching the road. I have met travellers who understand that only after a few days in " +
        "the wastes.",
      choices: [
        { text: "What has Hervor told you?", nextNodeId: "hervor" },
        { text: "Why did you choose Reykdal?", nextNodeId: "settlers" },
        {
          text: "What do you cook when the usual supplies run short?",
          nextNodeId: "ashland-supper",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-meal-from-the-ash",
              status: "not-started",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    hervor: {
      text:
        "She says there is more life in Ashenfields than most travellers bother to notice. I believe " +
        "her, though I leave the unfamiliar things she finds to those who understand them. I have quite" +
        " enough work feeding people with what I know.",
      choices: [
        { text: "Why did you choose Reykdal?", nextNodeId: "settlers" },
        {
          text: "Has Hervor found anything we could use for a meal?",
          nextNodeId: "ashland-supper",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-meal-from-the-ash",
              status: "not-started",
            },
          ],
        },
        {
          text: "Did everyone enjoy the meal?",
          nextNodeId: "ashland-supper-afterwards",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-meal-from-the-ash",
              status: "completed",
            },
          ],
        },
        { text: "Thank you for your time.", nextNodeId: "farewell" },
      ],
    },

    settlers: {
      text:
        "I came to help a relative and intended to leave once the work was done. Then a neighbour " +
        "needed help, and then another. At some point I stopped speaking of Reykdal as a place I was " +
        "visiting.",
      choices: [{ text: "Thank you for your time.", nextNodeId: "farewell" }],
    },

    farewell: {
      text: "Eat well before you leave us.",
      choices: [],
    },

    "ashland-supper": {
      text:
        "Ashcap mushrooms grow in the hollows. Hervor taught me which ones to look for. They might not " +
        "look appetising to somebody from Goldvale, but I have seen a whole table brighten when a pot " +
        "of something warm comes out of the hearth.",
      choices: [
        {
          text: "Could I gather some ingredients for you?",
          nextNodeId: "ashland-supper-request",
        },
        { text: "I will think about it.", nextNodeId: "farewell" },
      ],
    },

    "ashland-supper-request": {
      text:
        "Gather twenty ashcaps yourself at Cinderbloom Hollow, then bring them here with twenty cooked " +
        "pork. I want to show you that this land isn't quite as barren as it seems. Once you know where" +
        " the food comes from, you may never look at the wastes in the same way again.",
      choices: [
        {
          text: "I'll gather the mushrooms and bring some pork.",
          nextNodeId: "ashland-supper-agreed",
          requirements: [
            {
              kind: "quest-status",
              questId: "a-meal-from-the-ash",
              status: "not-started",
            },
          ],
          effects: [{ kind: "start-quest", questId: "a-meal-from-the-ash" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "ashland-supper-agreed": {
      text:
        "Thank you. Start with the ashcaps in the hollow; the pork can come from your stores. Come back" +
        " with both, and let me see what I can do with them.",
      choices: [],
    },

    "ashland-supper-advice": {
      text:
        "Twenty ashcaps gathered at Cinderbloom Hollow and twenty cooked pork. Hervor would be pleased " +
        "to know you've had a look at the things growing here for yourself.",
      choices: [
        {
          text: "I've brought the ashcaps and the pork.",
          nextNodeId: "ashland-supper-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-meal-from-the-ash" },
          ],
        },
        { text: "I had better get back to it.", nextNodeId: "farewell" },
        {
          text: "There was something else I wanted to ask.",
          nextNodeId: "greeting",
        },
      ],
    },

    "ashland-supper-settled": {
      text:
        "Lovely. There is enough here to make a proper meal, rather than something people eat merely " +
        "because they have to. Come back to the hearth whenever you need a warm place to sit. " +
        "Ashenfields needn't mean spending every evening cold and hungry.",
      choices: [],
      onEnter: [{ kind: "complete-quest", questId: "a-meal-from-the-ash" }],
    },

    "ashland-supper-afterwards": {
      text:
        "Even the traveller who announced he didn't eat mushrooms asked what was in the pot. I told him" +
        " I'd explain after he finished the bowl. Sometimes it is easier to show somebody than to tell " +
        "them.",
      choices: [{ text: "Until next time.", nextNodeId: "farewell" }],
    },
  },
} satisfies DialogueDefinition;
