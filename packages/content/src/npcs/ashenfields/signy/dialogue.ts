import type { DialogueDefinition } from "@glodvaka/domain";
import { aMealFromTheAsh } from "../../../quests/other/a-meal-from-the-ash";
import { questStartRequirements } from "../../../quests/quest-start-requirements";

export const signyDialogue = {
  entryNodeId: "greeting",
  nodes: {
    greeting: {
      text: "Even in Ashenfields, a hearth is more than a fire.",
      choices: [
        { text: "Who gathers here?", nextNodeId: "conversation" },
        { text: "Isn't it already hot enough here?", nextNodeId: "hearth" },
        {
          text: "What did you want me to prepare?",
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
          text: "I've prepared the ten Ashcap Hunter Stews.",
          nextNodeId: "ashland-supper-settled",
          requirements: [
            { kind: "quest-ready", questId: "a-meal-from-the-ash" },
          ],
        },
        {
          text: "Is there anything I could prepare for the hearth?",
          nextNodeId: "ashland-supper",
          requirements: [
            {
              kind: "quest-status",
              questId: "trouble-in-the-pasture",
              status: "completed",
            },
            {
              kind: "quest-status",
              questId: "a-meal-from-the-ash",
              status: "not-started",
            },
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
          requirements: questStartRequirements(aMealFromTheAsh),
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
          requirements: questStartRequirements(aMealFromTheAsh),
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
        "Ashcap mushrooms grow in the hollows. Hervor taught me which ones to look for, and Sunniva has " +
        "been studying them at Cinderbloom Hollow. They might not look appetising to somebody from " +
        "Goldvale, but they make a fine stew.",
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
        "Speak with Sunniva at Cinderbloom Hollow about the ashcaps. Gather twenty mushrooms there, then " +
        "prepare ten Ashcap Hunter Stews using cooked bear meat and bread. Bring the stews here to " +
        "the hearth. I want to show you that this land isn't as barren as it seems.",
      choices: [
        {
          text: "I'll speak with Sunniva and prepare the stews.",
          nextNodeId: "ashland-supper-agreed",
          requirements: questStartRequirements(aMealFromTheAsh),
          effects: [{ kind: "start-quest", questId: "a-meal-from-the-ash" }],
        },
        { text: "I will come back when I am ready.", nextNodeId: "farewell" },
      ],
    },

    "ashland-supper-agreed": {
      text:
        "Thank you. Sunniva will tell you about the ashcaps at the hollow. Gather twenty, then cook ten " +
        "stews with the bear meat and bread. You're welcome to use the hearth here in Reykdal.",
      choices: [],
    },

    "ashland-supper-advice": {
      text:
        "Speak with Sunniva in Cinderbloom Hollow first. Then gather twenty ashcaps there and cook ten " +
        "Ashcap Hunter Stews with them, cooked bear meat and bread. Bring the prepared meals here.",
      choices: [
        {
          text: "I've prepared the ten Ashcap Hunter Stews.",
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
